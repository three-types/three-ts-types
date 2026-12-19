import * as THREE from 'three/webgpu';
import { Fn, color, mix, positionWorld, uniform, uv } from 'three/tsl';
import { Inspector } from 'three/addons/inspector/Inspector.js';
import { LoadingScreen } from 'three/addons/misc/LoadingScreen.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { unwrapUVs, UnwrapUVsResult } from 'three/addons/utils/unwrapUVs.js';

let camera: THREE.PerspectiveCamera, scene: THREE.Scene, renderer: THREE.WebGPURenderer, controls: OrbitControls;
let status: HTMLElement, atlasCanvas: HTMLCanvasElement, islandTexture: THREE.CanvasTexture;
let previewMaterial: THREE.MeshStandardMaterial,
    islandMaterial: THREE.MeshBasicNodeMaterial,
    densityMaterial: THREE.MeshBasicNodeMaterial;
let atlasSize: THREE.UniformNode<'float', number>, densityTarget: THREE.UniformNode<'float', number>;
let loader: GLTFLoader, objLoader: OBJLoader;
let root: THREE.Object3D | undefined, result: UnwrapUVsResult | null | undefined;
let originals: { mesh: THREE.Mesh; geometry: THREE.BufferGeometry; material: THREE.Material | THREE.Material[] }[] = [];
let loadId = 0,
    unwrapId = 0;

const params: {
    model: string;
    mode: 'lightmap' | 'normal';
    resolution: number;
    useInputUVs: boolean;
    view: string;
    referenceDensity: number;
} = {
    model: 'DamagedHelmet/glTF/DamagedHelmet.gltf',
    mode: 'lightmap',
    resolution: 2048,
    useInputUVs: false,
    view: 'checker',
    referenceDensity: 0,
};

init().catch(reportError);

async function init() {
    status = document.getElementById('status')!;
    atlasCanvas = document.getElementById('atlas') as HTMLCanvasElement;

    // scene

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x303b4b);

    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.01, 10000);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x667788, 3));

    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(3, 5, 4);
    scene.add(light);

    // renderer

    renderer = new THREE.WebGPURenderer({ antialias: true });
    renderer.inspector = new Inspector();

    const loadingScreen = new LoadingScreen(renderer);
    loadingScreen.show();

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // preview materials

    const checkerTexture = new THREE.TextureLoader().load('textures/uv_grid_opengl.jpg');
    checkerTexture.channel = 1;
    checkerTexture.colorSpace = THREE.SRGBColorSpace;

    previewMaterial = new THREE.MeshStandardMaterial({ map: checkerTexture, roughness: 0.8, side: THREE.DoubleSide });

    islandTexture = new THREE.CanvasTexture(atlasCanvas);
    islandTexture.channel = 1;
    islandTexture.colorSpace = THREE.SRGBColorSpace;
    islandTexture.generateMipmaps = false;
    islandTexture.minFilter = THREE.LinearFilter;

    islandMaterial = new THREE.MeshBasicNodeMaterial({ map: islandTexture, side: THREE.DoubleSide, toneMapped: false });

    atlasSize = uniform(2048);
    densityTarget = uniform(1);

    densityMaterial = new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide, toneMapped: false });
    densityMaterial.colorNode = Fn(() => {
        const dx = positionWorld.dFdx(),
            dy = positionWorld.dFdy();
        const texel = uv(1).mul(atlasSize);
        const tx = texel.dFdx(),
            ty = texel.dFdy();
        const normal = dx.cross(dy);
        const areaSquared = normal.dot(normal).max(1e-30);
        const a = dy.cross(normal).div(areaSquared);
        const b = normal.cross(dx).div(areaSquared);
        const gradientU = a.mul(tx.x).add(b.mul(ty.x));
        const gradientV = a.mul(tx.y).add(b.mul(ty.y));
        // Singular values measure density along both principal surface directions.
        const trace = gradientU.dot(gradientU).add(gradientV.dot(gradientV));
        const cross = gradientU.cross(gradientV);
        const determinant = cross.dot(cross);
        const largest = trace.add(trace.mul(trace).sub(determinant.mul(4)).max(0).sqrt()).mul(0.5);
        const smallest = determinant.div(largest.max(1e-30));
        const ratio = largest
            .sqrt()
            .div(densityTarget)
            .max(densityTarget.div(smallest.max(1e-30).sqrt()))
            .max(1);
        const deviation = ratio.log2().clamp(0, 1);
        const green = color('#28d45c'),
            yellow = color('#ffe030'),
            red = color('#ef3028');
        return mix(mix(green, yellow, deviation.mul(2).clamp(0, 1)), red, deviation.mul(2).sub(1).clamp(0, 1));
    })();

    // loaders

    const draco = new DRACOLoader().setDecoderPath('jsm/libs/draco/gltf/');
    loader = new GLTFLoader().setDRACOLoader(draco);
    objLoader = new OBJLoader();

    // parameters

    const query = new URLSearchParams(location.search);
    if (query.has('model')) params.model = query.get('model')!;
    if (query.get('mode') === 'normal') params.mode = 'normal';
    if (['1024', '2048', '4096', '8192', '16384'].includes(query.get('resolution')!))
        params.resolution = Number(query.get('resolution'));
    params.useInputUVs = query.get('authored') === 'true';

    const gui = (renderer.inspector as Inspector).createParameters('UV unwrap');
    gui.add(params, 'model', {
        'Damaged Helmet': 'DamagedHelmet/glTF/DamagedHelmet.gltf',
        Soldier: 'Soldier.glb',
        Xbot: 'Xbot.glb',
        'Lee Perry Smith': 'LeePerrySmith/LeePerrySmith.glb',
        'Space ship hallway': 'space_ship_hallway.glb',
        'Walt head (OBJ)': '../obj/walt/WaltHead.obj',
        'Ninja head (OBJ)': '../obj/ninja/ninjaHead_Low.obj',
        'Male (OBJ)': '../obj/male02/male02.obj',
        'Female (OBJ)': '../obj/female02/female02.obj',
        'Cerberus (OBJ)': '../obj/cerberus/Cerberus.obj',
        Duck: 'duck.glb',
        Horse: 'Horse.glb',
        Flamingo: 'Flamingo.glb',
        Parrot: 'Parrot.glb',
        'Robot expressive': 'RobotExpressive/RobotExpressive.glb',
        Nefertiti: 'Nefertiti/Nefertiti.glb',
        Ferrari: 'ferrari.glb',
        Rolex: 'rolex.glb',
        'Sheen chair': 'SheenChair.glb',
        'Steampunk camera': 'steampunk_camera.glb',
        'Tennyson bust': 'tennyson-bust.glb',
        'Venice mask': 'venice_mask.glb',
        'Littlest Tokyo': 'LittlestTokyo.glb',
        'Torus knot': 'torus-knot',
        Tube: 'tube',
    })
        .name('Model')
        .listen()
        .onChange((value: string) => loadModel(value).catch(reportError));
    gui.add(params, 'view', {
        'UV grid': 'checker',
        'UV islands': 'islands',
        'Texel density': 'density',
        'Original materials': 'original',
    })
        .name('View')
        .onChange(updateMaterials);

    const inputs = gui.addFolder('Unwrap Input');
    inputs
        .add(params, 'mode', { Lightmap: 'lightmap', 'Normal bake': 'normal' })
        .name('Method')
        .info(
            'Lightmap: faster, but produces more islands. Normal bake: fewer, larger islands (via LSCM) that follow the original UV seams.',
        )
        .onChange(unwrap);
    inputs.add(params, 'resolution', [1024, 2048, 4096, 8192, 16384]).name('Atlas size').onChange(unwrap);
    inputs
        .add(params, 'useInputUVs')
        .name('Preserve authored islands')
        .info(
            'Splits charts only at seams in the existing uv attribute and reuses the authored UV layout of each island, rescaled and repacked into the atlas. Islands that exceed the stretch limit are split or reprojected.',
        )
        .onChange(unwrap);
    inputs
        .add(params, 'referenceDensity')
        .name('Target texels / unit')
        .info('0 uses the fitted atlas density. Both principal directions are compared with this target.')
        .onChange(updateMaterials);

    window.addEventListener('resize', onWindowResize);

    await renderer.init();
    renderer.setAnimationLoop(animate);

    await loadModel(params.model);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    controls.update();

    renderer.render(scene, camera);
}

function updateMaterials() {
    if (result) densityTarget.value = params.referenceDensity > 0 ? params.referenceDensity : result.texelsPerUnit;
    // Without a result the meshes have no uv1, so only the original materials apply.
    for (const item of originals)
        item.mesh.material = !result
            ? item.material
            : params.view === 'checker'
              ? previewMaterial
              : params.view === 'density'
                ? densityMaterial
                : params.view === 'islands'
                  ? islandMaterial
                  : item.material;
}

async function unwrap() {
    if (!root) return;
    const id = ++unwrapId;
    status.textContent = 'Unwrapping model…';
    status.classList.remove('error', 'warning');
    // Let the status paint before the synchronous unwrap blocks the main thread.
    await new Promise(resolve => setTimeout(resolve, 20));
    if (id !== unwrapId) return;
    for (const item of originals) {
        if (item.mesh.geometry !== item.geometry) item.mesh.geometry.dispose();
        item.mesh.geometry = item.geometry;
    }

    const triangles = originals.reduce(
        (sum, item) => sum + (item.geometry.index ?? item.geometry.attributes.position).count / 3,
        0,
    );
    let summary = '';
    try {
        const start = performance.now();
        result = unwrapUVs(root!, {
            mode: params.mode,
            useInputUVs: params.useInputUVs,
            resolution: Number(params.resolution),
        });
        const elapsed = performance.now() - start;
        summary = `${triangles.toLocaleString()} triangles / ${result ? result.charts.length : '–'} charts\n${elapsed.toFixed(1)} ms\n${result ? result.texelsPerUnit.toFixed(2) : '–'} texels/world unit`;
        if (!result)
            throw new Error(
                'Unwrap failed: the charts do not fit the atlas. Try a larger atlas or partition the model.',
            );
        atlasSize.value = result.resolution;
        const { excludedFaces, tinyFaces, singleTriangleCharts } = result.warnings;
        const warnings = [];
        if (excludedFaces)
            warnings.push(`${excludedFaces} degenerate or Float32-limited faces excluded from the atlas`);
        if (tinyFaces) warnings.push(`${tinyFaces} faces under 0.01 atlas pixels squared; increase the atlas size`);
        if (singleTriangleCharts > triangles / 2)
            warnings.push(
                `${singleTriangleCharts} single-triangle charts; the mesh is fragmented (e.g. nonmanifold or duplicated faces)`,
            );
        status.classList.toggle('warning', warnings.length > 0);
        status.textContent = `${summary}\n${warnings.length ? 'Quality warnings' : 'No quality warnings'}\n${warnings.join('\n')}`;
        drawAtlas();
        updateMaterials();
    } catch (error) {
        result = null;
        const canvas = document.getElementById('atlas') as HTMLCanvasElement;
        canvas.getContext('2d')!.clearRect(0, 0, canvas.width, canvas.height);
        islandTexture.needsUpdate = true;
        for (const item of originals) item.mesh.material = item.material;
        reportError(error as Error);
        if (summary) status.textContent = `${summary}\n${(error as Error).message}`;
    }
}

function drawAtlas() {
    // Cap the preview canvas; 8K and 16K atlases would need up to 1 GB of canvas memory.
    const size = Math.min(result!.resolution, 4096);
    if (atlasCanvas.width !== size) {
        islandTexture.dispose();
        atlasCanvas.width = atlasCanvas.height = size;
    }

    const context = atlasCanvas.getContext('2d')!;
    context.fillStyle = '#000';
    context.fillRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    const paths = result!.charts.map(() => new Path2D());
    for (const record of result!.meshes) {
        const geometry = record.mesh.geometry,
            uv = geometry.attributes.uv1,
            index = geometry.index;
        for (let face = 0; face < record.faceCharts.length; face++) {
            const chart = record.faceCharts[face];
            if (chart < 0) continue;
            const path = paths[chart];
            for (let j = 0; j < 3; j++) {
                const v = index!.getX(face * 3 + j),
                    x = uv.getX(v) * atlasCanvas.width,
                    y = (1 - uv.getY(v)) * atlasCanvas.height;
                if (j === 0) path.moveTo(x, y);
                else path.lineTo(x, y);
            }

            path.closePath();
        }
    }

    // Fill the chart gutters too, so filtering at island edges does not sample black.
    context.lineWidth = (2 * result!.padding * size) / result!.resolution;
    context.lineJoin = 'round';
    for (let chart = 0; chart < paths.length; chart++) {
        context.fillStyle = context.strokeStyle = `hsl(${(chart * 137.508) % 360},65%,60%)`;
        context.stroke(paths[chart]);
        context.fill(paths[chart]);
    }

    islandTexture.needsUpdate = true;
}

async function loadModel(name: string) {
    params.model = name;
    const id = ++loadId;
    status.textContent = 'Loading model…';
    status.classList.remove('error', 'warning');
    let loaded: THREE.Object3D;
    if (name === 'torus-knot' || name === 'tube') {
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-2, 0, 0),
            new THREE.Vector3(-1, 1, 0),
            new THREE.Vector3(1, -1, 1),
            new THREE.Vector3(2, 0, 0),
        ]);
        loaded = new THREE.Mesh(
            name === 'tube' ? new THREE.TubeGeometry(curve, 64, 0.3, 12) : new THREE.TorusKnotGeometry(1, 0.3, 128, 16),
            new THREE.MeshStandardMaterial(),
        );
    } else {
        try {
            loaded = name.endsWith('.obj')
                ? await objLoader.loadAsync(`models/gltf/${name}`)
                : (await loader.loadAsync(`models/gltf/${name}`)).scene;
        } catch (error) {
            if (id !== loadId) return;
            throw error;
        }
    }

    if (id !== loadId) {
        disposeModel(loaded);
        return;
    }

    if (root) {
        scene.remove(root);
        for (const item of originals) {
            item.mesh.material = item.material;
            item.geometry.dispose();
        }

        disposeModel(root);
    }

    root = loaded;
    originals = [];
    root.traverse(mesh => {
        if ((mesh as THREE.Mesh).isMesh)
            originals.push({
                mesh: mesh as THREE.Mesh,
                geometry: (mesh as THREE.Mesh).geometry,
                material: (mesh as THREE.Mesh).material,
            });
    });
    scene.add(root);
    const box = new THREE.Box3().setFromObject(root),
        center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    controls.target.copy(center);
    camera.position.copy(center).add(new THREE.Vector3(size * 0.65, size * 0.35, size * 0.9));
    camera.near = Math.max(size / 10000, 0.001);
    camera.far = Math.max(size * 100, 10);
    camera.updateProjectionMatrix();
    controls.update();
    await unwrap();
    return result;
}

function disposeModel(object: THREE.Object3D) {
    object.traverse(object => {
        const mesh = object as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        for (const material of ([] as THREE.Material[]).concat(mesh.material)) {
            for (const value of Object.values(material))
                if (value && value.isTexture) (value as THREE.Texture).dispose();
            material.dispose();
        }
    });
}

function reportError(error: Error) {
    status.classList.remove('warning');
    status.classList.add('error');
    status.textContent = error.message;
    console.error(error);
}
