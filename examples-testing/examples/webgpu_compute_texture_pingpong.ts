import * as THREE from 'three/webgpu';
import {
    storageTexture,
    textureStore,
    Fn,
    instanceIndex,
    uniform,
    float,
    vec2,
    vec4,
    uvec2,
    ivec2,
    int,
    NodeAccess,
} from 'three/tsl';

import WebGPU from 'three/addons/capabilities/WebGPU.js';

let camera: THREE.OrthographicCamera, scene: THREE.Scene, renderer: THREE.WebGPURenderer;
let computeInitNode: THREE.ComputeNode, computeToPing: THREE.ComputeNode, computeToPong: THREE.ComputeNode;
let pingTexture: THREE.StorageTexture, pongTexture: THREE.StorageTexture;
let material: THREE.MeshBasicMaterial;
let phase = true;
let lastUpdate = -1;

const width = 512,
    height = 512;

const seed = uniform(new THREE.Vector2());

init();

async function init() {
    if (WebGPU.isAvailable() === false) {
        document.body.appendChild(WebGPU.getErrorMessage());

        throw new Error('No WebGPU support');
    }

    const aspect = window.innerWidth / window.innerHeight;
    camera = new THREE.OrthographicCamera(-aspect, aspect, 1, -1, 0, 2);
    camera.position.z = 1;

    scene = new THREE.Scene();

    // texture

    const hdr = true;

    pingTexture = new THREE.StorageTexture(width, height);
    pongTexture = new THREE.StorageTexture(width, height);

    if (hdr) {
        pingTexture.type = THREE.HalfFloatType;
        pongTexture.type = THREE.HalfFloatType;
    }

    const rand2 = Fn(([n]: [THREE.Node<'vec2'>]) => {
        return n.dot(vec2(12.9898, 4.1414)).sin().mul(43758.5453).fract();
    });

    // Create storage texture nodes with proper access
    const writePing = storageTexture(pingTexture).setAccess(NodeAccess.WRITE_ONLY);
    const readPing = storageTexture(pingTexture).setAccess(NodeAccess.READ_ONLY);
    const writePong = storageTexture(pongTexture).setAccess(NodeAccess.WRITE_ONLY);
    const readPong = storageTexture(pongTexture).setAccess(NodeAccess.READ_ONLY);

    const computeInit = Fn(() => {
        const posX = instanceIndex.mod(width);
        const posY = instanceIndex.div(width);
        const indexUV = uvec2(posX, posY);
        const uv = vec2(float(posX).div(width), float(posY).div(height));

        const r = rand2(uv.add(seed.mul(100))).sub(rand2(uv.add(seed.mul(300))));
        const g = rand2(uv.add(seed.mul(200))).sub(rand2(uv.add(seed.mul(300))));
        const b = rand2(uv.add(seed.mul(200))).sub(rand2(uv.add(seed.mul(100))));

        textureStore(writePing, indexUV, vec4(r, g, b, 1));
    });

    computeInitNode = computeInit()
        .compute(width * height)
        .setName('Ping-Pong Texture / Initialize');

    // compute ping-pong: blur function using .load() for textureLoad
    const blur = Fn(([readTex, uv]: [THREE.StorageTextureNode, THREE.Node<'ivec2'>]) => {
        const c0 = readTex.load(uv.add(ivec2(-1, 1)));
        const c1 = readTex.load(uv.add(ivec2(-1, -1)));
        const c2 = readTex.load(uv.add(ivec2(0, 0)));
        const c3 = readTex.load(uv.add(ivec2(1, -1)));
        const c4 = readTex.load(uv.add(ivec2(1, 1)));

        return c0.add(c1).add(c2).add(c3).add(c4).div(5.0);
    });

    // compute loop: read from one texture, blur, write to another
    const computePingPong = Fn(([readTex, writeTex]: [THREE.StorageTextureNode, THREE.StorageTextureNode]) => {
        const posX = instanceIndex.mod(width);
        const posY = instanceIndex.div(width);
        const indexUV = ivec2(int(posX), int(posY));

        const color = blur(readTex, indexUV);

        textureStore(writeTex, indexUV, vec4(color.rgb.mul(1.05), 1));
    });

    computeToPong = computePingPong(readPing, writePong)
        .compute(width * height)
        .setName('Ping-Pong Texture / Update, Ping to Pong');
    computeToPing = computePingPong(readPong, writePing)
        .compute(width * height)
        .setName('Ping-Pong Texture / Update, Pong to Ping');

    //

    material = new THREE.MeshBasicMaterial({ color: 0xffffff, map: pongTexture });

    const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    scene.add(plane);

    renderer = new THREE.WebGPURenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(render);
    document.body.appendChild(renderer.domElement);

    await renderer.init();

    window.addEventListener('resize', onWindowResize);

    // compute init

    renderer.compute(computeInitNode);
}

function onWindowResize() {
    renderer.setSize(window.innerWidth, window.innerHeight);

    const aspect = window.innerWidth / window.innerHeight;

    const frustumHeight = camera.top - camera.bottom;

    camera.left = (-frustumHeight * aspect) / 2;
    camera.right = (frustumHeight * aspect) / 2;

    camera.updateProjectionMatrix();
}

function render() {
    const time = performance.now();
    const seconds = Math.floor(time / 1000);

    // reset every second

    if (phase && seconds !== lastUpdate) {
        seed.value.set(Math.random(), Math.random());

        renderer.compute(computeInitNode);

        lastUpdate = seconds;
    }

    // compute step

    renderer.compute(phase ? computeToPong : computeToPing);

    material.map = phase ? pongTexture : pingTexture;

    phase = !phase;

    // render step

    // update material texture node

    renderer.render(scene, camera);
}
