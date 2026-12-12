export default ReprojectedBeautyNode;
export function reprojectedBeauty(beautyPass: PassNode, prePass: PassNode): ReprojectedBeautyNode;
/**
 * Reprojects the beauty of the previous frame into the current one, so screen-space
 * effects like SSR or SSGI can trace it before the beauty of the current frame is
 * rendered. RGB holds the color, alpha the history support (zero if missing).
 *
 * The effect runs between a pre-pass and the beauty pass. The pre-pass provides the
 * depth and a `velocity` output with `vec3( velocity, velocityViewZ )`. The beauty
 * pass still holds the previous frame at that time, so it must not swap its output
 * via `getPreviousTextureNode()`. Use `rtt()` to cache the result when sampling it
 * many times per pixel.
 *
 * ```js
 * const prePass = pass( scene, camera );
 * prePass.setMRT( mrt( { normal: packNormalToOctahedral( normalView ), velocity: vec3( velocity, velocityViewZ ) } ) );
 *
 * const beautyPass = pass( scene, camera );
 * const beauty = reprojectedBeauty( beautyPass, prePass );
 *
 * const reflection = ssr( beauty, prePassDepth, prePassNormal, { camera } );
 * ```
 *
 * Note: This node can only be used with `WebGPURenderer`.
 *
 * @augments SampleNode
 * @three_import import { reprojectedBeauty } from 'three/addons/tsl/display/ReprojectedBeautyNode.js';
 */
declare class ReprojectedBeautyNode extends SampleNode {
    /**
     * Constructs a new reprojected beauty node.
     *
     * @param {PassNode} beautyPass - The beauty pass. It is rendered after the effect.
     * @param {PassNode} prePass - The pre-pass providing the depth and velocity.
     */
    constructor(beautyPass: PassNode, prePass: PassNode);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isReprojectedBeautyNode: boolean;
    /**
     * The beauty pass.
     *
     * @type {PassNode}
     */
    beautyPass: PassNode;
    /**
     * The pre-pass providing the depth and velocity.
     *
     * @type {PassNode}
     */
    prePass: PassNode;
    /**
     * The size of the pre-pass in the previous frame.
     *
     * @private
     * @type {Vector2}
     */
    private _previousSize;
    /**
     * The x and y offsets of the camera's projection matrix in the previous frame.
     *
     * @private
     * @type {Vector2}
     */
    private _previousProjectionOffset;
    /**
     * The camera's near and far planes.
     *
     * @private
     * @type {UniformNode<vec2>}
     */
    private _cameraNearFar;
    /**
     * The camera's near and far planes in the previous frame.
     *
     * @private
     * @type {UniformNode<vec2>}
     */
    private _previousCameraNearFar;
    /**
     * The inverse projection matrix of the camera.
     *
     * @private
     * @type {UniformNode<mat4>}
     */
    private _cameraProjectionMatrixInverse;
    /**
     * The jitter of the previous frame relative to the current one in uv space,
     * e.g. from TRAA. Velocity does not contain the jitter.
     *
     * @private
     * @type {UniformNode<vec2>}
     */
    private _jitterDelta;
    /**
     * Whether the previous frame can be reprojected into the current one.
     * Its update advances the history once per frame.
     *
     * @private
     * @type {UniformNode<bool>}
     */
    private _historyValid;
    /**
     * Advances the history by one frame.
     *
     * @private
     * @return {boolean} Whether the previous frame can be reprojected into the current one.
     */
    private _updateHistory;
    /**
     * Reprojects the beauty of the previous frame at the given uv.
     *
     * @private
     * @param {Node<vec2>} uvNode - The uv in the current frame.
     * @return {Node<vec4>} The color in RGB and the history support in alpha.
     */
    private _reproject;
}
import { SampleNode } from "three/webgpu";
