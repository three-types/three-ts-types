import * as THREE from 'three/webgpu';
import { texture } from 'three/tsl';

import { Inspector } from 'three/addons/inspector/Inspector.js';

let camera: THREE.PerspectiveCamera, scene: THREE.Scene, renderer: THREE.WebGPURenderer;
const mouse = new THREE.Vector2();

let quadMesh: THREE.QuadMesh, renderTarget: THREE.RenderTarget;

let box: THREE.InstancedMesh, box2: THREE.InstancedMesh;

const dpr = 1;

const params = {
    animated: true,
    multisampling: true,
};

const mat4 = new THREE.Matrix4();

const count = 50;
const fullRadius = 20; // Radius of the sphere
const halfRadius = 10; // Radius of the sphere
const positions = new Array(count).fill(undefined).map((_, i) => {
    const radius = i % 2 === 0 ? fullRadius : halfRadius;

    const phi = Math.acos(2 * Math.random() - 1) - Math.PI / 2; // phi: latitude, range -π/2 to π/2
    const theta = 2 * Math.PI * Math.random(); // theta: longitude, range 0 to 2π

    return new THREE.Vector3(
        radius * Math.cos(phi) * Math.cos(theta), // x
        radius * Math.sin(phi), // y
        radius * Math.cos(phi) * Math.sin(theta), // z
    );
});

init();
initGUI();

function initGUI() {
    const gui = (renderer.inspector as Inspector).createParameters('Settings');
    gui.add(params, 'multisampling');
    gui.add(params, 'animated');
}

function init() {
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 50);
    camera.position.z = 3;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    // textured mesh

    const geometryBox = new THREE.BoxGeometry(7, 7, 7, 12, 12, 12);
    const materialBox = new THREE.MeshBasicNodeMaterial();
    const materialBoxInner = new THREE.MeshBasicNodeMaterial({ color: 0xff0000 });

    materialBox.wireframe = true;

    //

    box = new THREE.InstancedMesh(geometryBox, materialBox, count);
    box2 = new THREE.InstancedMesh(geometryBox, materialBoxInner, count);

    for (let i = 0; i < count; i++) {
        box.setMatrixAt(i, mat4.identity().setPosition(positions[i]));
        box2.setMatrixAt(i, mat4.multiplyScalar(0.996).setPosition(positions[i]));
    }

    scene.add(box, box2);

    //

    renderer = new THREE.WebGPURenderer({ antialias: true });
    renderer.inspector = new Inspector();
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(animate);
    document.body.appendChild(renderer.domElement);

    renderTarget = new THREE.RenderTarget(window.innerWidth * dpr, window.innerHeight * dpr, {
        samples: params.multisampling ? 4 : 1,
        depthBuffer: true,
    });

    window.addEventListener('mousemove', onWindowMouseMove);
    window.addEventListener('resize', onWindowResize);

    // FX

    // modulate the final color based on the mouse position

    const materialFX = new THREE.MeshBasicNodeMaterial();
    materialFX.colorNode = texture(renderTarget.texture).rgb;

    quadMesh = new THREE.QuadMesh(materialFX);
    quadMesh.name = 'MSAA / Display Buffers';
}

function onWindowMouseMove(e: MouseEvent) {
    mouse.x = e.offsetX / window.innerWidth;
    mouse.y = e.offsetY / window.innerHeight;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderTarget.setSize(window.innerWidth * dpr, window.innerHeight * dpr);
}

function animate() {
    if (params.animated) {
        box.rotation.x += 0.001;
        box.rotation.y += 0.002;
        box2.rotation.x += 0.001;
        box2.rotation.y += 0.002;
    }

    renderTarget.samples = params.multisampling ? 4 : 1;

    renderer.setRenderTarget(renderTarget);
    renderer.render(scene, camera);

    renderer.setRenderTarget(null);
    quadMesh.render(renderer);
}
