/**
 * A meshlet drawing pipeline with a hybrid rasterizer. Like {@link MeshletDrawingPipeline}, compute shaders select the
 * level of detail and cull objects and clusters, but the visible clusters are rasterized into a visibility
 * buffer: small triangles in software by a compute shader, large triangles by the hardware rasterizer. A
 * resolve pass shades the visibility buffer with the material of the meshes: its node graph is evaluated on
 * the reconstructed surface (position, normal, model matrices and the attributes of the geometry) with
 * analytic derivatives, so custom nodes, lights, shadows and the environment work as usual and the meshes
 * depth test against other objects.
 *
 * The visibility buffer stores the triangle in 16 bits, so only the levels of detail whose triangles fit
 * into this range are used. Geometries whose most detailed level doesn't fit are drawn by the hardware
 * pipeline of {@link MeshletDrawingPipeline}. The instance is stored in 17 bits: the batches of a render list
 * beyond 131072 instances are drawn by the hardware pipeline, like alpha-tested materials ( the software rasterizer
 * doesn't evaluate the material ), double sided materials and impostors. Objects drawn as impostors don't resolve their box. The resolve only writes the color, so render calls with MRT, like the
 * velocity of TRAA, draw all clusters with the hardware pipeline. The position node of the material is evaluated
 * per corner of the triangles by the software rasterizer and by the resolve.
 * With `renderer.reversedDepthBuffer` enabled, all clusters are drawn with the hardware pipeline.
 *
 * ```js
 * renderer.drawingPipeline = new VisibilityBufferDrawingPipeline();
 * ```
 *
 * This class is experimental and its interface might change.
 *
 * @augments MeshletDrawingPipeline
 */
export class VisibilityBufferDrawingPipeline extends MeshletDrawingPipeline {
    /**
     * Constructs a new visibility buffer drawing pipeline.
     *
     * @param {Object} [parameters] - The configuration parameter.
     * @param {number} [parameters.lodThreshold=1] - The projected error in pixels below which a simpler level of detail is selected.
     * @param {number} [parameters.lodTransition=0] - The fraction of `lodThreshold` over which adjacent levels of detail crossfade with a screen-door dither mask.
     * Only the clusters drawn by the hardware rasterizer crossfade, the levels of the software rasterizer switch at once.
     * @param {number} [parameters.transitionScreenRadius=0] - The radius in pixels below which the levels of detail of objects switch without a transition, `0` crossfades all objects.
     * @param {number} [parameters.shadowLodThreshold=1] - The projected error in shadow map texels below which a simpler level of detail is selected for shadow casters.
     * @param {number} [parameters.maxRasterSize=8] - The maximum screen-space size in pixels of triangles rasterized in software.
     * @param {boolean} [parameters.debug=false] - Whether the clusters should be shown with a flat color each instead of the material.
     * @param {boolean} [parameters.occlusionCulling=true] - Whether the clusters hidden by other clusters should be culled.
     * @param {boolean} [parameters.dag=false] - Whether the levels of detail of the geometries are a DAG of meshlet groups, so each region selects its own level.
     */
    constructor({ lodThreshold, lodTransition, transitionScreenRadius, shadowLodThreshold, maxRasterSize, debug, occlusionCulling, dag }?: {
        lodThreshold?: number | undefined;
        lodTransition?: number | undefined;
        transitionScreenRadius?: number | undefined;
        shadowLodThreshold?: number | undefined;
        maxRasterSize?: number | undefined;
        debug?: boolean | undefined;
        occlusionCulling?: boolean | undefined;
        dag?: boolean | undefined;
    });
    _hardware: boolean;
    /**
     * The maximum screen-space size in pixels of triangles rasterized in software.
     * Larger triangles are drawn by the hardware rasterizer. The software rasterizer
     * loops over the pixels of a triangle in one thread, so it only pays off for small
     * triangles.
     *
     * @type {number}
     * @default 8
     */
    maxRasterSize: number;
    updateView(record: any, width: any, height: any): Object | null;
    _isSupportedMaterial(material: any): boolean;
    _canMergeLevels(): boolean;
    createView(width: any, height: any, occlusion: any): Object | null;
    /**
     * The batches of the software rasterizer index the triangles of one geometry, each geometry has its own batches.
     *
     * @param {Object} clusters - The cluster data of the geometry.
     * @return {Object} The key.
     */
    _getBatchKey(clusters: Object): Object;
    _usesMvp(view: any): boolean;
    createBatch(entry: any, capacity: any, view: any, culling: any): MeshletBatch | VisibilityBufferBatch;
}
import { MeshletDrawingPipeline } from './MeshletDrawingPipeline.js';
import { MeshletBatch } from './MeshletDrawingPipeline.js';
/**
 * A batch drawing the visible clusters into a visibility buffer: a compute shader rasterizes the small
 * triangles in software and queues the large ones for the hardware rasterizer. A resolve draws the bounding
 * box of each object and shades the fragments whose visible triangle belongs to the object.
 *
 * @private
 * @augments MeshletBatch
 */
declare class VisibilityBufferBatch extends MeshletBatch {
    triangleBase: import("three/webgpu").UniformNode | undefined;
    maxRasterSize: import("three/webgpu").UniformNode | undefined;
    instanceOffset: import("three/webgpu").UniformNode | undefined;
    hwMesh: Mesh | undefined;
    resolveCount: import("three/webgpu").UniformNode | undefined;
    resolveMesh: Mesh | undefined;
    fullscreenMesh: Mesh | undefined;
    update(...parameters: any[]): void;
}
import { Mesh } from 'three/webgpu';
export {};
