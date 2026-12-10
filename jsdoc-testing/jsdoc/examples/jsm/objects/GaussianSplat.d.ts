/**
 * A minimal renderer for 3D Gaussian splat geometry.
 *
 * Note that this class can only be used with {@link WebGPURenderer}. The
 * `forceWebGL` fallback of {@link WebGPURenderer} is supported, but
 * {@link WebGLRenderer} is not. Import maps or package exports must resolve
 * both `three/webgpu` and `three/tsl`.
 *
 * ```js
 * const splats = new GaussianSplat( geometry );
 * scene.add( splats );
 * ```
 *
 * @augments Mesh
 * @three_import import { GaussianSplat } from 'three/addons/objects/GaussianSplat.js';
 */
export class GaussianSplat extends Mesh {
    /**
     * Constructs a new Gaussian splat mesh.
     *
     * @param {BufferGeometry} splatGeometry - The splat geometry to render. Higher-order spherical harmonics attributes must use packed `Uint32Array` words from {@link createGaussianSplatGeometry} (`SH_BAND_WORDS[ degree ]` words per splat, four clamped-byte coefficients per word).
     * @param {Object} [options] - Options.
     * @param {boolean} [options.autoSort=true] - Whether to sort automatically in `onBeforeRender`.
     * @param {boolean} [options.antialiased=true] - Whether the splats were trained with antialiasing (Mip-Splatting), and scale their opacities to compensate. Defaults to `splatGeometry.userData.antialiased` if set by the loader, otherwise `true`.
     * @param {number} [options.filterSize] - The filter size of the 2D splat kernel. Defaults to 0.1 (Mip-Splatting) if `antialiased` is `true`, otherwise 0.3 (standard 3DGS). Provide this argument if your splat was trained with a different filter size.
     */
    constructor(splatGeometry: BufferGeometry, { autoSort, antialiased, filterSize }?: {
        autoSort?: boolean | undefined;
        antialiased?: boolean | undefined;
        filterSize?: number | undefined;
    });
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isGaussianSplat: boolean;
    /**
     * The source splat geometry.
     *
     * @type {BufferGeometry}
     */
    splatGeometry: BufferGeometry;
    /**
     * The bounding box of the splats. Can be computed via {@link GaussianSplat#computeBoundingBox}.
     *
     * @type {?Box3}
     * @default null
     */
    boundingBox: Box3 | null;
    /**
     * The bounding sphere of the splats. Can be computed via {@link GaussianSplat#computeBoundingSphere}.
     *
     * @type {?Sphere}
     * @default null
     */
    boundingSphere: Sphere | null;
    /**
     * Whether to sort automatically in `onBeforeRender`.
     *
     * @type {boolean}
     */
    autoSort: boolean;
    _buffers: {
        count: any;
        sphericalHarmonicsDegree: any;
        webGLBuffersEnabled: boolean;
        centerAttribute: StorageBufferAttribute;
        covarianceAAttribute: StorageBufferAttribute;
        covarianceBAttribute: StorageBufferAttribute;
        colorAttribute: StorageBufferAttribute;
        centerRead: import("three/webgpu").StorageBufferNode;
        covarianceARead: import("three/webgpu").StorageBufferNode;
        covarianceBRead: import("three/webgpu").StorageBufferNode;
        colorRead: import("three/webgpu").StorageBufferNode;
    };
    _sort: CountingSort;
    _sortMatrix: import("three/webgpu").UniformNode;
    _sortDepthRange: import("three/webgpu").UniformNode;
    _sortInitialized: boolean;
    _lastSortDirection: Vector3;
    _localCameraPosition: import("three/webgpu").UniformNode;
    _sphericalHarmonicsComputeNode: any;
    _sphericalHarmonicsInitialized: boolean;
    _lastSphericalHarmonicsCameraMatrix: Matrix4;
    _lastSphericalHarmonicsWorldMatrix: Matrix4;
    _sphericalHarmonicsVertexNode: void | null;
    _precomputedSphericalHarmonicsVertexNode: void;
    _positionAttribute: any;
    onBeforeRender: (renderer: any, scene: any, camera: any) => void;
    /**
     * Updates the view-dependent spherical harmonics colors if the camera or
     * mesh transform has changed.
     *
     * @param {Renderer} renderer - The renderer.
     * @param {Camera} camera - The camera used for rendering.
     * @return {boolean} Whether a compute pass was dispatched this call.
     */
    updateSphericalHarmonics(renderer: Renderer, camera: Camera): boolean;
    /**
     * Computes the bounding box of the splats, updating {@link GaussianSplat#boundingBox}.
     *
     * Each splat is expanded by its own extent rather than treated as a point, so the bounds cover
     * what is drawn.
     */
    computeBoundingBox(): void;
    /**
     * Computes the bounding sphere of the splats, updating {@link GaussianSplat#boundingSphere}.
     *
     * Each splat is expanded by its own extent rather than treated as a point, so the bounds cover
     * what is drawn.
     */
    computeBoundingSphere(): void;
    /**
     * Computes intersection points between a casted ray and the splats.
     *
     * @param {Raycaster} raycaster - The raycaster.
     * @param {Array<Object>} intersects - The target array that holds the intersection points.
     */
    raycast(raycaster: Raycaster, intersects: Array<Object>): void;
    /**
     * Updates the draw order if the camera or mesh orientation has changed enough
     * to need a new sort.
     *
     * @param {Renderer} renderer - The renderer.
     * @param {Camera} camera - The camera used for rendering.
     * @return {boolean} Whether a sort was dispatched this call.
     */
    updateSort(renderer: Renderer, camera: Camera): boolean;
    _needsSort(camera: any): boolean;
    _updateSortUniforms(camera: any): void;
    _sortCPU(): void;
}
import { Mesh } from 'three/webgpu';
import { Box3 } from 'three/webgpu';
import { Sphere } from 'three/webgpu';
import { StorageBufferAttribute } from 'three/webgpu';
import { CountingSort } from '../gpgpu/CountingSort.js';
import { Vector3 } from 'three/webgpu';
import { Matrix4 } from 'three/webgpu';
