import * as THREE from 'three';

import Stats from 'three/addons/libs/stats.module.js';
import { GUI } from 'three/addons/libs/lil-gui.module.min.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { SSAARenderPass } from 'three/addons/postprocessing/SSAARenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

let camera: THREE.PerspectiveCamera,
    scene: THREE.Scene,
    renderer: THREE.WebGLRenderer,
    controls,
    stats: Stats,
    mesh: THREE.InstancedMesh,
    material: THREE.MeshStandardMaterial;

let composer: EffectComposer;

const amount = parseInt(window.location.search.slice(1)) || 3;
const count = Math.pow(amount, 3);

const color = new THREE.Color();

const params = {
    alpha: 0.5,
    alphaHash: true,
};

init();

function init() {
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(amount, amount, amount);
    camera.lookAt(0, 0, 0);

    scene = new THREE.Scene();

    const geometry = new THREE.IcosahedronGeometry(0.5, 3);

    material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        alphaHash: params.alphaHash,
        opacity: params.alpha,
    });

    mesh = new THREE.InstancedMesh(geometry, material, count);

    let i = 0;
    const offset = (amount - 1) / 2;

    const matrix = new THREE.Matrix4();

    for (let x = 0; x < amount; x++) {
        for (let y = 0; y < amount; y++) {
            for (let z = 0; z < amount; z++) {
                matrix.setPosition(offset - x, offset - y, offset - z);

                mesh.setMatrixAt(i, matrix);
                mesh.setColorAt(i, color.setHex(Math.random() * 0xffffff));

                i++;
            }
        }
    }

    scene.add(mesh);

    //

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(animate);
    document.body.appendChild(renderer.domElement);

    //

    const environment = new RoomEnvironment();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);

    scene.environment = pmremGenerator.fromScene(environment, 0.04).texture;
    environment.dispose();

    //

    composer = new EffectComposer(renderer);

    const ssaaRenderPass = new SSAARenderPass(scene, camera);
    ssaaRenderPass.sampleLevel = 3;

    composer.addPass(ssaaRenderPass);
    composer.addPass(new OutputPass());

    //

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;

    //

    const gui = new GUI();

    gui.add(params, 'alpha', 0, 1).onChange(onMaterialUpdate);
    gui.add(params, 'alphaHash').onChange(onMaterialUpdate);

    const ssaaFolder = gui.addFolder('SSAA');
    ssaaFolder.add(ssaaRenderPass, 'sampleLevel', 0, 4, 1);

    //

    stats = new Stats();
    document.body.appendChild(stats.dom);

    window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
}

function onMaterialUpdate() {
    material.opacity = params.alpha;
    material.alphaHash = params.alphaHash;
    material.transparent = !params.alphaHash;
    material.depthWrite = params.alphaHash;

    material.needsUpdate = true;
}

function animate() {
    composer.render();

    stats.update();
}
