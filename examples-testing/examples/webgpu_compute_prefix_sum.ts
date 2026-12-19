import * as THREE from 'three/webgpu';
import { vec3, vec4, uv, uint, Fn, vec2, uvec2, floor, instanceIndex } from 'three/tsl';

import { PrefixSum } from 'three/addons/gpgpu/PrefixSum.js';
import { Inspector } from 'three/addons/inspector/Inspector.js';
import WebGPU from 'three/addons/capabilities/WebGPU.js';

if (WebGPU.isAvailable() === false) {
    document.body.appendChild(WebGPU.getErrorMessage());

    throw new Error('No WebGPU support');
}

const effectController = {
    currentStep: 'Reduce',
    loggedBuffer: 'Output',
    displayedBuffer: 'Reduction',
};

const PREFIX_SUM_BUFFER_TYPES = {
    OUTPUT: 'Output',
};

let computeReset: THREE.ComputeNode;

// Test with numbers that are non-divisible by 4 to validate against
// vec4 alligned PrefixSum shaders
const size = 16384;

const getGridDimensions = (reductionArray: THREE.TypedArray) => {
    const gridWidth =
        Math.sqrt(reductionArray.length) % 2 === 0
            ? Math.floor(Math.sqrt(reductionArray.length))
            : Math.floor(Math.sqrt(reductionArray.length / 2));

    const gridHeight = reductionArray.length / gridWidth;

    return { gridWidth, gridHeight };
};

async function init() {
    const aspect = window.innerWidth / window.innerHeight;
    const camera = new THREE.OrthographicCamera(-aspect, aspect, 1, -1, 0, 2);
    camera.position.z = 1;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x212121);

    const inputAttribute = new THREE.StorageBufferAttribute(new Uint32Array(size).fill(1), 1);

    const renderer = new THREE.WebGPURenderer({ antialias: false });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.inspector = new Inspector();

    await renderer.init();

    // Arguments: renderer/compute engine + buffer attribute holding the data to sum
    const prefixSumModule = new PrefixSum(inputAttribute, { isInclusive: false });
    console.log(prefixSumModule);

    const storageBuffers = (
        prefixSumModule as unknown as {
            _storageBuffers: {
                outputBuffer: THREE.StorageBufferNode<'uvec4'>;
                unvectorizedOutputBuffer: THREE.StorageBufferNode<'uint'>;
            };
        }
    )._storageBuffers;

    computeReset = Fn(() => {
        const { outputBuffer } = storageBuffers;

        outputBuffer.element(instanceIndex).assign(vec4(1, 1, 1, 1));
    })().compute(size, [prefixSumModule.workgroupSize]);

    const getElementIndex = Fn(
        ([uvNode, gridWidth, gridHeight]: [THREE.Node<'vec2'>, THREE.Node<'uint'>, THREE.Node<'uint'>]) => {
            const newUV = uvNode.mul(vec2(gridWidth, gridHeight));
            const pixel = uvec2(uint(floor(newUV.x)), uint(floor(newUV.y)));
            const elementIndex = uint(gridWidth).mul(pixel.y).add(pixel.x);

            return elementIndex;
        },
        {
            uvNode: 'vec2',
            gridWidth: 'uint',
            gridHeight: 'uint',
            return: 'uint',
        },
    );

    const getColor = Fn(
        ([colorChanger, gridWidth, gridHeight]: [THREE.Node<'float'>, THREE.Node<'float'>, THREE.Node<'float'>]) => {
            const subtracter = colorChanger.div(gridWidth.mul(gridHeight));
            return vec3(subtracter.oneMinus()).toVar();
        },
        {
            colorChanger: 'float',
            gridWidth: 'float',
            gridHeight: 'float',
            return: 'vec3',
        },
    );

    const createDisplayMesh = (elementsStorage: THREE.StorageBufferNode<'uint'>) => {
        const material = new THREE.MeshBasicNodeMaterial({ color: 0x00ff00 });

        const display = Fn(() => {
            const { gridWidth, gridHeight } = getGridDimensions(inputAttribute.array);

            const elementIndex = getElementIndex(uv(), uint(gridWidth), uint(gridHeight));

            const color = getColor(elementsStorage.element(elementIndex), gridWidth, gridHeight).toVar();

            return color;
        });

        material.colorNode = display();
        const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
        return plane;
    };

    scene.add(createDisplayMesh(storageBuffers.unvectorizedOutputBuffer));

    const animate = () => {
        renderer.render(scene, camera);
    };

    let prefixSumComplete = false;

    const validateOutput = (values: Uint32Array, isInclusive: boolean) => {
        const sumType = isInclusive ? 'Inclusive' : 'Exclusive';

        let validate: (values: Uint32Array, i: number) => boolean;

        if (isInclusive) {
            validate = (values: Uint32Array, i: number) => values[i] === i + 1;
        } else {
            validate = (values: Uint32Array, i: number) => values[i] === i;
        }

        for (let i = 0; i < size; i++) {
            if (!validate(values, i)) {
                console.error(`${sumType} Prefix Sum invalid: element ${i} is ${values[i]} in sum of all 1s buffer.`);

                return;
            }
        }

        console.log(`Prefix sum valid: all ${size} elements hold their index.`);
    };

    const params = {
        logOutputBuffer: async () => {
            const selectedBuffer = storageBuffers.outputBuffer;
            const values = new Uint32Array(await renderer.getArrayBufferAsync(selectedBuffer.value));

            console.log(values);

            if (effectController.loggedBuffer === PREFIX_SUM_BUFFER_TYPES.OUTPUT) {
                if (prefixSumComplete) {
                    validateOutput(values, prefixSumModule.isInclusive);
                } else {
                    console.log('Output buffer was reset since the last prefix sum, skipping validation.');
                }
            }
        },
    };

    const gui = (renderer.inspector as Inspector).createParameters('Settings');
    gui.add(params, 'logOutputBuffer').name('Log Output Buffer');

    renderer.setAnimationLoop(animate);
    document.body.appendChild(renderer.domElement);

    const stepAnimation = async function () {
        if (prefixSumComplete) {
            renderer.compute(computeReset);
        } else {
            await prefixSumModule.compute(renderer);
        }

        prefixSumComplete = !prefixSumComplete;

        setTimeout(stepAnimation, 1000);
    };

    window.addEventListener('resize', onWindowResize);

    function onWindowResize() {
        renderer.setSize(window.innerWidth, window.innerHeight);

        const aspect = window.innerWidth / window.innerHeight;

        const frustumHeight = camera.top - camera.bottom;

        camera.left = (-frustumHeight * aspect) / 2;
        camera.right = (frustumHeight * aspect) / 2;

        camera.updateProjectionMatrix();

        renderer.render(scene, camera);
    }

    stepAnimation();
}

init();
