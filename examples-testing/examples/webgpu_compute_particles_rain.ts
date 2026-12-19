import * as THREE from 'three/webgpu';
import {
    Fn,
    texture,
    uv,
    uint,
    instancedArray,
    positionWorld,
    billboarding,
    time,
    hash,
    deltaTime,
    vec2,
    instanceIndex,
    positionGeometry,
    If,
} from 'three/tsl';

import { Inspector } from 'three/addons/inspector/Inspector.js';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';

const maxParticleCount = 50000;
const instanceCount = maxParticleCount / 2;

let camera: THREE.PerspectiveCamera, scene: THREE.Scene, renderer: THREE.WebGPURenderer;
let controls: OrbitControls;
let computeParticles: THREE.ComputeNode;
let monkey: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
let timer: THREE.Timer;

let collisionBox: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>,
    collisionCamera: THREE.OrthographicCamera,
    collisionPosRT: THREE.RenderTarget,
    collisionPosMaterial: THREE.MeshBasicNodeMaterial;
let collisionBoxPos: THREE.Vector3, collisionBoxPosUI: THREE.Vector3;

init();

async function init() {
    const { innerWidth, innerHeight } = window;

    camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 110);
    camera.position.set(40, 8, 0);
    camera.lookAt(0, 0, 0);

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(3, 17, 17);
    scene.add(dirLight);

    scene.add(new THREE.AmbientLight(0x111111));

    //

    collisionCamera = new THREE.OrthographicCamera(-50, 50, 50, -50, 0.1, 50);
    collisionCamera.position.y = 50;
    collisionCamera.lookAt(0, 0, 0);
    collisionCamera.layers.disableAll();
    collisionCamera.layers.enable(1);

    collisionPosRT = new THREE.RenderTarget(1024, 1024);
    collisionPosRT.texture.type = THREE.HalfFloatType;
    collisionPosRT.texture.magFilter = THREE.NearestFilter;
    collisionPosRT.texture.minFilter = THREE.NearestFilter;
    collisionPosRT.texture.generateMipmaps = false;

    collisionPosMaterial = new THREE.MeshBasicNodeMaterial();
    collisionPosMaterial.colorNode = positionWorld;

    //

    const positionBuffer = instancedArray(maxParticleCount, 'vec3');
    const velocityBuffer = instancedArray(maxParticleCount, 'vec3');
    const ripplePositionBuffer = instancedArray(maxParticleCount, 'vec3');
    const rippleTimeBuffer = instancedArray(maxParticleCount, 'vec3');

    // compute

    const randUint = () => uint(Math.random() * 0xffffff);

    const computeInit = Fn(() => {
        const position = positionBuffer.element(instanceIndex);
        const velocity = velocityBuffer.element(instanceIndex);
        const ripplePosition = ripplePositionBuffer.element(instanceIndex);
        const rippleTime = rippleTimeBuffer.element(instanceIndex);

        const randX = hash(instanceIndex);
        const randY = hash(instanceIndex.add(randUint()));
        const randZ = hash(instanceIndex.add(randUint()));

        position.x = randX.mul(100).add(-50);
        position.y = randY.mul(25);
        position.z = randZ.mul(100).add(-50);

        velocity.y = randX.mul(-0.04).add(-0.2);

        ripplePosition.x = randZ.mul(100).add(-50);
        ripplePosition.y = -1;
        ripplePosition.z = randY.mul(100).add(-50);

        rippleTime.x = 1000;
    })()
        .compute(maxParticleCount)
        .setName('Rain / Initialize Particles');

    //

    const computeUpdate = Fn(() => {
        const getCoord = (pos: THREE.Node<'vec2'>) => pos.add(50).div(100);

        const position = positionBuffer.element(instanceIndex);
        const velocity = velocityBuffer.element(instanceIndex);
        const ripplePosition = ripplePositionBuffer.element(instanceIndex);
        const rippleTime = rippleTimeBuffer.element(instanceIndex);

        position.addAssign(velocity);

        rippleTime.x = rippleTime.x.add(deltaTime.mul(4));

        //

        const collisionArea = texture(collisionPosRT.texture, getCoord(position.xz));

        const surfaceOffset = 0.05;

        const floorPosition = collisionArea.y.add(surfaceOffset);

        // floor

        const ripplePivotOffsetY = -0.9;

        If(position.y.add(ripplePivotOffsetY).lessThan(floorPosition), () => {
            position.y = 25;

            ripplePosition.xz = position.xz;
            ripplePosition.y = floorPosition;

            // reset hit time: x = time

            rippleTime.x = 1;

            // next drops will not fall in the same place

            position.x = hash(instanceIndex.toFloat().add(time)).mul(100).add(-50);
            position.z = hash(instanceIndex.toFloat().add(time.add(randUint())))
                .mul(100)
                .add(-50);
        });

        const rippleOnSurface = texture(collisionPosRT.texture, getCoord(ripplePosition.xz));

        const rippleFloorArea = rippleOnSurface.y.add(surfaceOffset);

        If(ripplePosition.y.greaterThan(rippleFloorArea), () => {
            rippleTime.x = 1000;
        });
    });

    computeParticles = computeUpdate().compute(maxParticleCount).setName('Rain / Update Particles');

    // rain

    const rainMaterial = new THREE.MeshBasicNodeMaterial();
    rainMaterial.colorNode = uv().distance(vec2(0.5, 0)).oneMinus().mul(3).exp().mul(0.1);
    rainMaterial.positionNode = positionGeometry.add(positionBuffer.toAttribute());
    rainMaterial.vertexNode = billboarding({ horizontalRotation: true });
    rainMaterial.opacity = 0.2;
    rainMaterial.depthWrite = false;
    rainMaterial.depthTest = true;
    rainMaterial.transparent = true;

    const rainParticles = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 2), rainMaterial);
    rainParticles.count = instanceCount;
    scene.add(rainParticles);

    // ripple

    const rippleTime = rippleTimeBuffer.element(instanceIndex).x;

    const rippleEffect = Fn(() => {
        const center = uv().add(vec2(-0.5)).length().mul(7);
        const distance = rippleTime.sub(center);

        return distance.min(1).sub(distance.max(1).sub(1));
    });

    const rippleMaterial = new THREE.MeshBasicNodeMaterial();
    rippleMaterial.colorNode = rippleEffect();
    rippleMaterial.positionNode = positionGeometry.add(ripplePositionBuffer.toAttribute());
    rippleMaterial.opacityNode = rippleTime.mul(0.3).oneMinus().max(0).mul(0.5);
    rippleMaterial.side = THREE.DoubleSide;
    rippleMaterial.forceSinglePass = true;
    rippleMaterial.depthWrite = false;
    rippleMaterial.depthTest = true;
    rippleMaterial.transparent = true;

    // ripple geometry

    const surfaceRippleGeometry = new THREE.PlaneGeometry(2.5, 2.5);
    surfaceRippleGeometry.rotateX(-Math.PI / 2);

    const xRippleGeometry = new THREE.PlaneGeometry(1, 2);
    xRippleGeometry.rotateY(-Math.PI / 2);

    const zRippleGeometry = new THREE.PlaneGeometry(1, 2);

    const rippleGeometry = BufferGeometryUtils.mergeGeometries([
        surfaceRippleGeometry,
        xRippleGeometry,
        zRippleGeometry,
    ]);

    const rippleParticles = new THREE.Mesh(rippleGeometry, rippleMaterial);
    rippleParticles.count = instanceCount;
    scene.add(rippleParticles);

    // floor geometry

    const floorGeometry = new THREE.PlaneGeometry(1000, 1000);
    floorGeometry.rotateX(-Math.PI / 2);

    const plane = new THREE.Mesh(floorGeometry, new THREE.MeshBasicMaterial({ color: 0x050505 }));
    scene.add(plane);

    //

    collisionBox = new THREE.Mesh(new THREE.BoxGeometry(30, 1, 15), new THREE.MeshStandardMaterial());
    collisionBox.material.color.set(0x333333);
    collisionBox.position.y = 12;
    collisionBox.scale.x = 3.5;
    collisionBox.layers.enable(1);
    scene.add(collisionBox);

    //

    const loader = new THREE.BufferGeometryLoader();
    loader.load('models/json/suzanne_buffergeometry.json', function (geometry) {
        geometry.computeVertexNormals();

        monkey = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }));
        monkey.scale.setScalar(5);
        monkey.rotation.y = Math.PI / 2;
        monkey.position.y = 4.5;
        monkey.layers.enable(1); // add to collision layer

        scene.add(monkey);
    });

    //

    timer = new THREE.Timer();
    timer.connect(document);

    //

    renderer = new THREE.WebGPURenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(animate);
    renderer.inspector = new Inspector();
    document.body.appendChild(renderer.domElement);

    await renderer.init();

    //

    renderer.compute(computeInit);

    //

    controls = new OrbitControls(camera, renderer.domElement);
    controls.minDistance = 5;
    controls.maxDistance = 50;
    controls.update();

    //

    window.addEventListener('resize', onWindowResize);

    // gui

    const gui = (renderer.inspector as Inspector).createParameters('Settings');

    // use lerp to smooth the movement
    collisionBoxPosUI = new THREE.Vector3().copy(collisionBox.position);
    collisionBoxPos = new THREE.Vector3();

    gui.add(collisionBoxPosUI, 'z', -50, 50, 0.001).name('position');
    gui.add(collisionBox.scale, 'x', 0.1, 3.5, 0.01).name('scale');
    gui.add(rainParticles, 'count', 200, maxParticleCount, 1)
        .name('drop count')
        .onChange(v => (rippleParticles.count = v));
}

function onWindowResize() {
    const { innerWidth, innerHeight } = window;

    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(innerWidth, innerHeight);
}

function animate() {
    timer.update();

    const delta = timer.getDelta();

    if (monkey) {
        monkey.rotation.y += delta;
    }

    collisionBoxPos.set(collisionBoxPosUI.x, collisionBoxPosUI.y, -collisionBoxPosUI.z);

    collisionBox.position.lerp(collisionBoxPos, 10 * delta);

    // position

    scene.overrideMaterial = collisionPosMaterial;
    scene.name = 'Rain / Collision Depth';
    renderer.setRenderTarget(collisionPosRT);
    renderer.render(scene, collisionCamera);

    // compute

    renderer.compute(computeParticles);

    // result

    scene.overrideMaterial = null;
    scene.name = 'Scene';
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
}
