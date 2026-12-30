export default RTTNode;
export function rtt(node: Node, ...params: any[]): RTTNode;
export function convertToTexture(node: Node, ...params: any[]): RTTNode;
/**
 * `RTTNode` takes another node and uses it with a `QuadMesh` to render into a texture (RTT).
 * This module is especially relevant in context of post processing where certain nodes require
 * texture input for their effects. With the helper function `convertToTexture()` which is based
 * on this module, the node system can automatically ensure texture input if required.
 *
 * @augments TextureNode
 */
declare class RTTNode extends TextureNode {
    /**
     * Constructs a new RTT node.
     *
     * @param {?Node} [node=null] - The node to render a texture with. If no node is applied, no resources are allocated and the node references the texture of its base node (used by clones).
     * @param {?number} [width=null] - The width of the internal render target. If no width is applied, the render target is automatically resized.
     * @param {?number} [height=null] - The height of the internal render target.
     * @param {Object} [options={}] - The options for the internal render target.
     * @param {number} [options.type=HalfFloatType] - The texture type.
     * @param {boolean} [options.autoUpdate=true] - Whether the texture should automatically be updated or not.
     * @param {number} [options.resolutionScale=1] - The resolution scale.
     */
    constructor(node?: Node | null, width?: number | null, height?: number | null, options?: {
        type?: number | undefined;
        autoUpdate?: boolean | undefined;
        resolutionScale?: number | undefined;
    });
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isRTTNode: boolean;
    /**
     * The node to render a texture with.
     *
     * @type {?Node}
     */
    node: Node | null;
    /**
     * The width of the internal render target.
     * If not width is applied, the render target is automatically resized.
     *
     * @type {?number}
     * @default null
     */
    width: number | null;
    /**
     * The height of the internal render target.
     *
     * @type {?number}
     * @default null
     */
    height: number | null;
    /**
     * The render target
     *
     * @type {?RenderTarget}
     */
    renderTarget: RenderTarget | null;
    /**
     * Whether the texture requires an update or not.
     *
     * @type {boolean}
     * @default true
     */
    textureNeedsUpdate: boolean;
    /**
     * Whether the texture should automatically be updated or not.
     *
     * @type {boolean}
     * @default true
     */
    autoUpdate: boolean;
    /**
     * The resolution scale
     *
     * @private
     * @type {number}
     * @default 1
     */
    private _resolutionScale;
    /**
     * The internal quad mesh for RTT.
     *
     * @private
     * @type {?QuadMesh}
     */
    private _quadMesh;
    /**
     * The renderer state saved and restored around the RTT render.
     * Kept per instance because nested RTT nodes must not share it.
     *
     * @private
     * @type {Object}
     */
    private _rendererState;
    /**
     * Whether the internal render target should automatically be resized or not.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly get autoResize(): boolean;
    /**
     * Sets up the internal material that renders the node into the texture.
     *
     * @param {NodeBuilder} builder - The current node builder.
     */
    setupPipeline(builder: NodeBuilder): void;
    /**
     * Sets the size of the internal render target.
     *
     * @param {number} width - The width to set.
     * @param {number} height - The height to set.
     */
    setSize(width: number, height: number): void;
    /**
     * Sets the resolution scale.
     * The resolution scale is a factor that is multiplied with the renderer's width and height.
     *
     * @param {number} resolutionScale - The resolution scale to set. A value of `1` means full resolution.
     * @returns {RTTNode} A reference to this node.
     */
    setResolutionScale(resolutionScale: number): RTTNode;
    /**
     * Gets the resolution scale.
     *
     * @returns {number} The resolution scale.
     */
    getResolutionScale(): number;
    /**
     * Overwritten since the value is defined by the internal render target.
     *
     * @param {Texture} value - The texture value.
     */
    set value(value: Texture);
    /**
     * The texture of the internal render target.
     *
     * @type {Texture}
     */
    get value(): Texture;
    /**
     * Renders the node's output into the internal render target before the main render pass.
     * Handles automatic resizing of the render target when `autoResize` is enabled,
     * and skips rendering if neither `textureNeedsUpdate` nor `autoUpdate` is true.
     *
     * @param {NodeFrame} frame - The current node frame, providing access to the renderer and other frame data.
     */
    updateBefore(frame: NodeFrame): void;
}
import TextureNode from '../accessors/TextureNode.js';
import { RenderTarget } from '../../core/RenderTarget.js';
