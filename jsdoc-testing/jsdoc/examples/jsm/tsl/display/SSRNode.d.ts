export default SSRNode;
export function ssr(colorNode: Node<any>, depthNode: Node<any>, normalNode: Node<any>, options?: SSRNodeOptions): SSRNode;
export type SSRNodeOptions = {
    /**
     * - When `false`, traces a single mirror reflection and softens roughness with a blur pass (first-generation SSR). When `true`, varies the reflection direction per pixel with stochastic GGX rays (second-generation SSR); higher quality on rough/glossy surfaces but noisier, so it expects a temporal/spatial denoiser downstream.
     */
    stochastic?: boolean | undefined;
    /**
     * - Per-pixel metalness. Only used when `stochastic=false` with `reflectNonMetals=false` for the non-metal early-out.
     */
    metalnessNode?: Node<any>;
    /**
     * - Per-pixel roughness. Drives GGX sampling and the blur mip selection.
     */
    roughnessNode?: Node<any>;
    /**
     * - Only used when `stochastic=false`. When `false`, non-metallic surfaces are discarded for a noticeable performance gain; set `true` to also reflect dielectrics (e.g. marble, polished wood, plastic).
     */
    reflectNonMetals?: boolean | undefined;
    /**
     * - Sub-step binary-search refinement of detected hits. Compile-time constant (baked into the shader at construction).
     */
    binaryRefine?: boolean | undefined;
    /**
     * - Camera the scene is rendered with. Inferred from the color pass when omitted.
     */
    camera?: Camera;
};
/**
 * @typedef {Object} SSRNodeOptions
 * @property {boolean} [stochastic=false] - When `false`, traces a single mirror reflection and softens roughness with a blur pass (first-generation SSR). When `true`, varies the reflection direction per pixel with stochastic GGX rays (second-generation SSR); higher quality on rough/glossy surfaces but noisier, so it expects a temporal/spatial denoiser downstream.
 * @property {Node<float>} [metalnessNode=null] - Per-pixel metalness. Only used when `stochastic=false` with `reflectNonMetals=false` for the non-metal early-out.
 * @property {Node<float>} [roughnessNode=null] - Per-pixel roughness. Drives GGX sampling and the blur mip selection.
 * @property {boolean} [reflectNonMetals=false] - Only used when `stochastic=false`. When `false`, non-metallic surfaces are discarded for a noticeable performance gain; set `true` to also reflect dielectrics (e.g. marble, polished wood, plastic).
 * @property {boolean} [binaryRefine=false] - Sub-step binary-search refinement of detected hits. Compile-time constant (baked into the shader at construction).
 * @property {Camera} [camera=null] - Camera the scene is rendered with. Inferred from the color pass when omitted.
 */
/**
 * Post processing node for computing screen space reflections (SSR).
 *
 * Outputs the reflected radiance premultiplied by its coverage, with the coverage in alpha and no BRDF
 * applied, for `builtinIndirectSpecularContext()`. Trace a `reprojectedBeauty()` to run before the beauty pass.
 *
 * Reference: {@link https://lettier.github.io/3d-game-shaders-for-beginners/screen-space-reflection.html}
 *
 * @augments Node
 * @three_import import { ssr } from 'three/addons/tsl/display/SSRNode.js';
 */
declare class SSRNode extends Node {
    /**
     * Constructs a new SSR node.
     *
     * @param {Node<vec4>} colorNode - The node that represents the beauty pass.
     * @param {Node<float>} depthNode - A node that represents the beauty pass's depth.
     * @param {Node<vec3>} normalNode - A node that represents the beauty pass's unit view-space normals.
     * @param {SSRNodeOptions} [options] - Optional inputs for material data.
     */
    constructor(colorNode: Node<any>, depthNode: Node<any>, normalNode: Node<any>, options?: SSRNodeOptions);
    /**
     * When `true`, the reflection direction is varied per pixel with stochastic GGX rays
     * (second-generation SSR). When `false`, a single mirror reflection is traced and
     * roughness is softened with a blur pass (first-generation SSR).
     *
     * @type {boolean}
     */
    stochastic: boolean;
    /**
     * The node that represents the beauty pass.
     *
     * @type {Node<vec4>}
     */
    colorNode: Node<any>;
    /**
     * A node that represents the beauty pass's depth.
     *
     * @type {Node<float>}
     */
    depthNode: Node<any>;
    /**
     * A node that represents the beauty pass's normals.
     *
     * @type {Node<vec3>}
     */
    normalNode: Node<any>;
    /**
     * Per-pixel metalness for the non-metal early-out of the mirror path. When `null`,
     * the shader treats surfaces as non-metallic.
     *
     * @type {?Node<float>}
     */
    metalnessNode: Node<any> | null;
    /**
     * Per-pixel roughness, used to drive the GGX reflection sampling and the blur mip
     * selection. When `null`, the shader treats surfaces as fully smooth.
     *
     * @type {?Node<float>}
     */
    roughnessNode: Node<any> | null;
    /**
     * Only used when {@link SSRNode#stochastic} is `false`. When `false`, non-metallic
     * surfaces are discarded for a noticeable performance gain; set `true` to also
     * reflect dielectrics. Baked into the shader as a compile-time constant; assigning a
     * new value recompiles the SSR material.
     *
     * @type {boolean}
     * @default false
     */
    _reflectNonMetals: boolean;
    /**
     * The resolution scale. Valid values are in the range
     * `[0,1]`. `1` means best quality but also results in
     * more computational overhead. Setting to `0.5` means
     * the effect is computed in half-resolution.
     *
     * @type {number}
     * @default 1
     */
    resolutionScale: number;
    /**
     * Controls how far a fragment can reflect. Increasing this value result in more
     * computational overhead but also increases the reflection distance.
     *
     * @type {UniformNode<float>}
     */
    maxDistance: UniformNode<any>;
    /**
     * Controls the cutoff between what counts as a possible reflection hit and what does not.
     *
     * @type {UniformNode<float>}
     */
    thickness: UniformNode<any>;
    /**
     * A multiplier for the overall reflection intensity. `1` leaves the
     * reflections unchanged, lower values dim them and higher values boost them.
     *
     * @type {UniformNode<float>}
     * @default 1
     */
    intensity: UniformNode<any>;
    /**
     * Screen-edge fade width, in UV units. As a screen-space hit approaches a screen
     * border, its coverage is faded over this distance so the material's environment
     * takes over. Only used by the stochastic path. `0` disables it.
     *
     * @type {UniformNode<float>}
     * @default 0.2
     */
    screenEdgeFade: UniformNode<any>;
    /**
     * Absolute luminance cap. Hits above this are scaled down (hue preserved).
     *
     * @type {UniformNode<float>}
     * @default 10
     */
    maxLuminance: UniformNode<any>;
    /**
     * This parameter controls how detailed the raymarching process works.
     * The value ranges is `[0,1]` where `1` means best quality (the maximum number
     * of raymarching iterations/samples) and `0` means no samples at all.
     *
     * A quality of `0.5` is usually sufficient for most use cases. Try to keep
     * this parameter as low as possible. Larger values result in noticeable more
     * overhead.
     *
     * @type {UniformNode<float>}
     */
    quality: UniformNode<any>;
    /**
     * Mirror bias for the stochastic GGX sampling. Concentrates the reflected rays toward
     * the lobe's narrow (near-mirror) core, trading sampling bias for less noise.
     * `0` samples the full VNDF lobe; values toward `1` tighten the cone. Range `[0,1]`.
     *
     * @type {UniformNode<float>}
     * @default 0
     */
    mirrorBias: UniformNode<any>;
    /**
     * The quality of the blur. Must be an integer in the range `[1,3]`.
     *
     * Baked into the blur shader as a compile-time constant so the `(size*2+1)²`
     * sample loop unrolls; assigning a new value recompiles the blur material.
     *
     * @type {number}
     * @default 2
     */
    _blurQuality: number;
    /**
     * Enables sub-step binary-search refinement of a detected hit. When on, a coarse
     * crossing is bisected toward the exact intersection (sharper hits, less step
     * aliasing) at the cost of extra depth samples. Baked into the shader as a
     * compile-time constant; assigning a new value rebuilds the SSR material.
     *
     * @type {boolean}
     * @default false
     */
    _binaryRefine: boolean;
    /**
     * Non-linear step distribution exponent. `1` = uniform steps; `> 1` concentrates
     * samples near the ray origin — where most short-range reflections are missed — and
     * spaces them out toward maxDistance, as `s = (i / steps) ^ stepExponent`.
     *
     * Baked into the shader as a compile-time constant so `pow()` folds to a few
     * multiplies; assigning a new value recompiles the SSR material. Only used by the
     * stochastic reflection path.
     *
     * @type {number}
     * @default 2
     */
    _stepExponent: number;
    /**
     * The camera the scene is rendered with.
     *
     * @type {Camera}
     */
    camera: Camera;
    /**
     * The spread of the blur. Automatically set when generating mips.
     *
     * @private
     * @type {UniformNode<int>}
     */
    private _blurSpread;
    /**
     * Represents the projection matrix of the scene's camera.
     *
     * @private
     * @type {UniformNode<mat4>}
     */
    private _cameraProjectionMatrix;
    /**
     * Represents the inverse projection matrix of the scene's camera.
     *
     * @private
     * @type {UniformNode<mat4>}
     */
    private _cameraProjectionMatrixInverse;
    /**
     * Represents the near value of the scene's camera.
     *
     * @private
     * @type {ReferenceNode<float>}
     */
    private _cameraNear;
    /**
     * Represents the far value of the scene's camera.
     *
     * @private
     * @type {ReferenceNode<float>}
     */
    private _cameraFar;
    _cameraWorldMatrix: import("three/webgpu").UniformNode;
    _cameraWorldPosition: import("three/webgpu").UniformNode;
    _cameraViewMatrix: import("three/webgpu").UniformNode;
    _cameraViewMatrixInverse: import("three/webgpu").UniformNode;
    /**
     * The resolution of the pass.
     *
     * @private
     * @type {UniformNode<vec2>}
     */
    private _resolution;
    _noiseIndex: import("three/webgpu").UniformNode;
    /**
     * The render target the SSR is rendered into.
     *
     * @private
     * @type {RenderTarget}
     */
    private _ssrRenderTarget;
    /**
     * The render target for the blurred SSR reflections.
     *
     * @private
     * @type {RenderTarget}
     */
    private _blurRenderTarget;
    /**
     * The material that is used to render the effect.
     *
     * @private
     * @type {NodeMaterial}
     */
    private _ssrMaterial;
    /**
     * The SSR fragment `Fn` and its shared context, captured in {@link SSRNode#setup}.
     * Re-invoking the `Fn` produces a fresh node graph, which is how the baked
     * compile-time constants are re-applied when they change (see {@link SSRNode#_buildSSRMaterial}).
     *
     * @private
     */
    private _ssrFn;
    _sharedContext: any;
    /**
     * The blur material.
     *
     * @private
     * @type {NodeMaterial}
     */
    private _blurMaterial;
    /**
     * The copy material.
     *
     * @private
     * @type {NodeMaterial}
     */
    private _copyMaterial;
    /**
     * The result of the effect is represented as a separate texture node.
     *
     * @private
     * @type {PassTextureNode}
     */
    private _textureNode;
    /**
     * The hit distance of the reflection, `null` when `stochastic` is `false`.
     *
     * @private
     * @type {?PassTextureNode}
     */
    private _hitDistanceNode;
    /**
     * Whether the blurred mips are rendered.
     *
     * @private
     * @type {boolean}
     */
    private _blurEnabled;
    /**
     * Holds the blurred SSR reflections.
     *
     * @private
     * @type {?PassTextureNode}
     */
    private _blurredTextureNode;
    set stepExponent(value: number);
    /**
     * Non-linear step distribution exponent (compile-time constant). See the backing
     * field for details. Assigning a new value recompiles the SSR material.
     *
     * @type {number}
     */
    get stepExponent(): number;
    set blurQuality(value: number);
    /**
     * Blur kernel size (compile-time constant). Assigning a new value recompiles the
     * blur material.
     *
     * @type {number}
     */
    get blurQuality(): number;
    /**
     * Builds (or rebuilds) the blur material's node graph, baking the current
     * {@link SSRNode#blurQuality} as the kernel size so the sample loop unrolls.
     *
     * @private
     */
    private _buildBlurMaterial;
    set binaryRefine(value: boolean);
    /**
     * Whether sub-step binary-search hit refinement is enabled (compile-time constant).
     * Assigning a new value rebuilds the SSR material.
     *
     * @type {boolean}
     */
    get binaryRefine(): boolean;
    set reflectNonMetals(value: boolean);
    /**
     * Whether dielectrics are reflected in the non-stochastic path (compile-time constant).
     * Assigning a new value rebuilds the SSR material.
     *
     * @type {boolean}
     */
    get reflectNonMetals(): boolean;
    /**
     * Rebuilds the SSR material's node graph by re-invoking the fragment `Fn`, which
     * re-bakes the compile-time constants ({@link SSRNode#binaryRefine},
     * {@link SSRNode#stepExponent}, {@link SSRNode#reflectNonMetals}) at their current
     * values. A no-op until {@link SSRNode#setup} has captured the `Fn`.
     *
     * @private
     */
    private _buildSSRMaterial;
    /**
     * Returns the result of the effect as a texture node.
     *
     * @return {PassTextureNode} A texture node that represents the result of the effect.
     */
    getTextureNode(): PassTextureNode;
    /**
     * Returns the blurred reflections at the blur level of the given roughness. Only for `stochastic=false`.
     *
     * @param {Node<float>} roughnessNode - The roughness that selects the blur level, e.g. `roughness` when sampled by a material.
     * @return {PassTextureNode} A texture node that represents the blurred reflections.
     */
    getBlurredTextureNode(roughnessNode: Node<any>): PassTextureNode;
    /**
     * Returns the world-space hit distance of the reflection, `ENV_RAY_LENGTH` for a miss and 0 without a reflection.
     * Only available when `stochastic` is `true`.
     *
     * @return {?PassTextureNode} A texture node that represents the hit distance.
     */
    getHitDistanceNode(): PassTextureNode | null;
    /**
     * Sets the size of the effect.
     *
     * @param {number} width - The width of the effect.
     * @param {number} height - The height of the effect.
     */
    setSize(width: number, height: number): void;
    /**
     * This method is used to render the effect once per frame.
     *
     * @param {NodeFrame} frame - The current node frame.
     */
    updateBefore(frame: NodeFrame): void;
    /**
     * This method is used to setup the effect's TSL code.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {PassTextureNode}
     */
    setup(): PassTextureNode;
    /**
     * Sets up the internal materials of the effect.
     *
     * @param {NodeBuilder} builder - The current node builder.
     */
    setupPipeline(builder: NodeBuilder): void;
    getRenderTarget(): RenderTarget;
}
import { Node } from 'three/webgpu';
import { RenderTarget } from 'three/webgpu';
