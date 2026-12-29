import * as THREE from 'three/webgpu';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { LightProbeGrid } from 'three/addons/lighting/LightProbeGrid.js';
import { LightProbeGridVoxelBaker } from 'three/addons/lighting/LightProbeGridVoxelBaker.js';

let camera, scene, renderer, torusKnot, probeBaker;

// tube, tubularSegments, radialSegments, p, q ( thin enough for light to get between the strands )
// the sign of q picks the twist that splits most quads along their short diagonal, which shades smoother

const knots = [
    [0.3, 128, 32, 1, -3],
    [0.26, 180, 28, 2, -3],
    [0.2, 224, 20, 2, -5],
    [0.23, 160, 24, 1, -4],
    [0.2, 220, 22, 3, 2],
    [0.18, 256, 20, 3, -4],
];

const materials = [];

const progressBar = document.getElementById('progressBar');

init();

async function init() {
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 4.5;

    scene = new THREE.Scene();

    // torus knot

    torusKnot = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshLambertMaterial());
    scene.add(torusKnot);

    // room, lit by its unlit emissive ceiling

    for (let i = 0; i < 6; i++) {
        const material =
            i === 2
                ? new THREE.MeshBasicMaterial({ side: THREE.BackSide })
                : new THREE.MeshLambertMaterial({ side: THREE.BackSide });

        materials.push(material);
    }

    const box = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 3), materials);
    scene.add(box);

    // light probe grid

    const probes = new LightProbeGrid(3, 3, 3, 16, 16, 16);
    scene.add(probes);

    probeBaker = new LightProbeGridVoxelBaker(probes, {
        voxelSize: 3 / 64,
        rays: 512,
        bounces: 4,
        layersPerFrame: 4,
        seeds: [[1.3, 1.3, 1.3]],
    });

    //

    renderer = new THREE.WebGPURenderer({ antialias: true });
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    await renderer.init();

    reset();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.minDistance = 1;
    controls.maxDistance = 10;

    document.getElementById('resetButton').addEventListener('click', reset);

    window.addEventListener('resize', onWindowResize);

    renderer.setAnimationLoop(animate);
}

function reset() {
    const knot = knots.shift();
    knots.push(knot);

    torusKnot.geometry.dispose();
    torusKnot.geometry = new THREE.TorusKnotGeometry(0.75, ...knot);

    for (const material of materials) {
        if (material.isMeshLambertMaterial) material.color.setHex(Math.random() * 0xffffff);
        else material.color.setScalar(3);
    }

    probeBaker.voxelizeScene(scene);
    probeBaker.startBake(renderer, scene);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    probeBaker.step(renderer);
    progressBar.value = probeBaker.progress;

    renderer.render(scene, camera);
}
