import * as THREE from 'three/webgpu';
import {
    pass,
    mrt,
    normalView,
    metalness,
    roughness,
    velocity,
    velocityViewZ,
    screenUV,
    color,
    sample,
    packNormalToRGB,
    packNormalToOctahedral,
    unpackOctahedralToNormal,
    vec2,
    vec3,
    vec4,
    uniform,
    mix,
    colorSpaceToWorking,
    builtinIndirectSpecularContext,
} from 'three/tsl';
import { ssr } from 'three/addons/tsl/display/SSRNode.js';
import { smaa } from 'three/addons/tsl/display/SMAANode.js';
import { reprojectedBeauty } from 'three/addons/tsl/display/ReprojectedBeautyNode.js';

import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Inspector } from 'three/addons/inspector/Inspector.js';

const params = {
    output: 'Beauty',
    enabled: true,
    quality: 0.5,
    intensity: 1,
    maxDistance: 1,
    thickness: 0.03,
    binaryRefine: false,
    roughness: 1,
    blur: true,
    blurQuality: 1,
};

let camera: THREE.PerspectiveCamera,
    scene: THREE.Scene,
    model: THREE.Group,
    renderer: THREE.WebGPURenderer,
    renderPipeline: THREE.RenderPipeline;
let controls: OrbitControls;

init();

async function init() {
    camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 50);
    camera.position.set(3, 2, 3);

    scene = new THREE.Scene();
    scene.backgroundNode = screenUV.distance(0.5).remap(0, 0.5).mix(color(0x888877), color(0x776666));

    const dracoLoader = new DRACOLoader();

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    loader.load('models/gltf/steampunk_camera.glb', function (gltf) {
        model = gltf.scene;

        model.traverse(function (object) {
            if ((object as THREE.Mesh<THREE.BufferGeometry, THREE.Material>).material) {
                // Avoid overdrawing
                (object as THREE.Mesh<THREE.BufferGeometry, THREE.Material>).material.side = THREE.FrontSide;
            }
        });

        model.position.y = 0.1;
        scene.add(model);
    });

    // Add a reflective plane under the camera

    const floorGeometry = new THREE.CircleGeometry(2, 64);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 1,
        roughness: 0.5,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.8;
    scene.add(floor);

    //

    renderer = new THREE.WebGPURenderer();
    // renderer.setPixelRatio( window.devicePixelRatio );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(animate);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.inspector = new Inspector();
    document.body.appendChild(renderer.domElement);

    await renderer.init();

    const environment = new RoomEnvironment();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);

    scene.environment = pmremGenerator.fromScene(environment, 0.04).texture;
    scene.environmentIntensity = 1.25;
    pmremGenerator.dispose();

    //

    renderPipeline = new THREE.RenderPipeline(renderer);

    // The execution order for this pipeline is: Pre-Pass -> SSR -> Beauty -> SMAA

    // Pre-pass: Provides the data SSR needs

    const prePass = pass(scene, camera);
    prePass.transparent = false;
    prePass.setMRT(
        mrt({
            output: packNormalToOctahedral(normalView), // the normals take the color attachment, so the pre-pass does not compute lighting
            metalrough: vec2(metalness, roughness), // pack metalness and roughness into a single attachment
            velocity: vec3(velocity, velocityViewZ),
        }),
    );

    const prePassNormal = prePass.getTextureNode().toInspector('Normal', node => {
        return colorSpaceToWorking(packNormalToRGB(unpackOctahedralToNormal(node.rg)), THREE.SRGBColorSpace);
    });
    const prePassDepth = prePass.getTextureNode('depth').toInspector('Depth', () => {
        return prePass.getLinearDepthNode();
    });
    const prePassMetalRough = prePass.getTextureNode('metalrough').toInspector('Metalness-Roughness');

    const normalTexture = prePass.getTexture('output');
    normalTexture.format = THREE.RGFormat;
    normalTexture.minFilter = normalTexture.magFilter = THREE.NearestFilter; // octahedral normals can't be filtered across their folds

    const metalRoughTexture = prePass.getTexture('metalrough');
    metalRoughTexture.type = THREE.UnsignedByteType; // optimize bandwidth
    metalRoughTexture.format = THREE.RGFormat;

    const velocityTexture = prePass.getTexture('velocity');
    velocityTexture.format = THREE.RGBAFormat;

    const sceneNormal = sample(uv => {
        return unpackOctahedralToNormal(prePassNormal.sample(uv).rg);
    });

    // Beauty (defined before SSR since SSR needs "beautyPass" as a parameter)

    const beautyPass = pass(scene, camera);
    const beautyPassColor = beautyPass.getTextureNode('output').toInspector('Color');

    // SSR

    const reflection = ssr(reprojectedBeauty(beautyPass, prePass), prePassDepth, sceneNormal, {
        camera,
        metalnessNode: prePassMetalRough.r,
        binaryRefine: params.binaryRefine,
    }).toInspector('SSR');

    const raw = reflection.getTextureNode();
    const blurred = reflection.getBlurredTextureNode(prePassMetalRough.g); // debug view, blurred by the pre-pass roughness
    const blurEnabled = uniform(1);

    // The materials shade the reflection with their BRDF, blurred by their own roughness, and fill the remaining coverage with the environment

    const ssrContext = builtinIndirectSpecularContext(
        mix(raw.sample(screenUV), reflection.getBlurredTextureNode(roughness).sample(screenUV), blurEnabled),
    );

    // SMAA

    const spatialAA = smaa(beautyPassColor);

    function updateOutput() {
        let view!: THREE.Node;

        switch (params.output) {
            case 'Beauty':
                view = spatialAA;
                break;
            case 'SSR':
                view = vec4(raw.rgb, 1);
                break;
            case 'SSR DN':
                view = vec4(blurred.rgb, 1);
                break;
            case 'Coverage':
                view = vec4(raw.aaa, 1);
                break;
        }

        beautyPass.contextNode = params.enabled ? ssrContext : null;
        beautyPass.needsUpdate = true;

        renderPipeline.outputNode = params.enabled ? view : beautyPass;
        renderPipeline.outputColorTransform = !params.enabled || params.output !== 'Coverage';
        renderPipeline.needsUpdate = true;
    }

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.update();

    window.addEventListener('resize', onWindowResize);

    // GUI

    const displayGui = (renderer.inspector as Inspector).createParameters('Display');
    displayGui
        .add(params, 'output', ['Beauty', 'SSR', 'SSR DN', 'Coverage'])
        .name('Output')
        .info('DN means denoise; this mirror example uses spatial blur rather than stochastic denoising.')
        .onChange(updateOutput);

    const ssrGui = (renderer.inspector as Inspector).createParameters('SSR');
    ssrGui.add(params, 'enabled').name('Enabled').onChange(updateOutput);
    ssrGui.add(params, 'intensity', 0, 1).name('Intensity').onChange(updateParameters);
    ssrGui.add(params, 'quality', 0, 1, 0.01).name('Quality').onChange(updateParameters);
    ssrGui.add(params, 'binaryRefine').name('Binary refine').onChange(updateParameters);
    ssrGui.add(params, 'maxDistance', 0, 1).name('Max distance').onChange(updateParameters);
    ssrGui.add(params, 'thickness', 0, 0.05).name('Thickness').onChange(updateParameters);

    const blurGui = (renderer.inspector as Inspector).createParameters('Blur');
    blurGui
        .add(params, 'blur')
        .name('Enabled')
        .onChange(value => (blurEnabled.value = Number(value)));
    blurGui.add(params, 'blurQuality', 1, 3, 1).name('Quality').onChange(updateParameters);

    const sceneGui = (renderer.inspector as Inspector).createParameters('Scene');
    sceneGui
        .add(params, 'roughness', 0, 1)
        .name('Roughness')
        .onChange(value => {
            model?.traverse(object => {
                if ((object as THREE.Mesh).material)
                    (object as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>).material.roughness = value;
            });
        });

    updateParameters();
    updateOutput();

    function updateParameters() {
        reflection.quality.value = params.quality;
        reflection.intensity.value = params.intensity;
        reflection.binaryRefine = params.binaryRefine;
        reflection.maxDistance.value = params.maxDistance;
        reflection.thickness.value = params.thickness;
        reflection.blurQuality = params.blurQuality;
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    controls.update();

    renderPipeline.render();
}
