export default Textures;
/**
 * This module manages the textures of the renderer.
 *
 * @private
 * @augments DataMap
 */
declare class Textures extends DataMap {
    /**
     * Constructs a new texture management component.
     *
     * @param {Renderer} renderer - The renderer.
     * @param {Backend} backend - The renderer's backend.
     * @param {Info} info - Renderer component for managing metrics and monitoring data.
     */
    constructor(renderer: Renderer, backend: Backend, info: Info);
    /**
     * The renderer.
     *
     * @type {Renderer}
     */
    renderer: Renderer;
    /**
     * The backend.
     *
     * @type {Backend}
     */
    backend: Backend;
    /**
     * Renderer component for managing metrics and monitoring data.
     *
     * @type {Info}
     */
    info: Info;
    /**
     * Renderer component for managing bindings.
     *
     * @type {?Bindings}
     * @default null
     */
    bindings: Bindings | null;
    /**
     * A set of HTMLTextures that need paint updates.
     *
     * @type {Set<HTMLTexture>}
     */
    _htmlTextures: Set<HTMLTexture>;
    /**
     * Stores weak references to the textures and render targets
     * with attached `dispose` event listeners.
     *
     * @private
     * @type {Set<WeakRef<(Texture|RenderTarget)>>}
     */
    private _tracked;
    /**
     * Removes weak references from `_tracked` when their texture or
     * render target has been garbage collected without an explicit
     * `dispose()`.
     *
     * @private
     * @type {FinalizationRegistry}
     */
    private _registry;
    /**
     * Updates the given render target. Based on the given render target configuration,
     * it updates the texture states representing the attachments of the framebuffer.
     *
     * @param {RenderTarget} renderTarget - The render target to update.
     * @param {number} [activeMipmapLevel=0] - The active mipmap level.
     */
    updateRenderTarget(renderTarget: RenderTarget, activeMipmapLevel?: number): void;
    /**
     * Updates the given texture. Depending on the texture state, this method
     * triggers the upload of texture data to the GPU memory. If the texture data are
     * not yet ready for the upload, it uses default texture data for as a placeholder.
     *
     * @param {Texture} texture - The texture to update.
     * @param {Object} [options={}] - The options.
     * @return {number} The current texture generation.
     */
    updateTexture(texture: Texture, options?: Object): number;
    /**
     * Updates the sampler for the given texture. This method has no effect
     * for the WebGL backend since it has no concept of samplers. Texture
     * parameters are configured with the `texParameter()` command for each
     * texture.
     *
     * In WebGPU, samplers are objects like textures and it's possible to share
     * them when the texture parameters match.
     *
     * @param {Sampler} binding - The sampler binding to update.
     * @return {string} The current sampler key.
     */
    updateSampler(binding: Sampler): string;
    /**
     * Computes the size of the given texture and writes the result
     * into the target vector. This vector is also returned by the
     * method.
     *
     * If no texture data are available for the compute yet, the method
     * returns default size values.
     *
     * @param {Texture} texture - The texture to compute the size for.
     * @param {Vector3} target - The target vector.
     * @return {Vector3} The target vector.
     */
    getSize(texture: Texture, target?: Vector3): Vector3;
    /**
     * Computes the number of mipmap levels for the given texture.
     *
     * @param {Texture} texture - The texture.
     * @param {number} width - The texture's width.
     * @param {number} height - The texture's height.
     * @return {number} The number of mipmap levels.
     */
    getMipLevels(texture: Texture, width: number, height: number): number;
    /**
     * Returns `true` if the given texture makes use of mipmapping.
     *
     * @param {Texture} texture - The texture.
     * @return {boolean} Whether mipmaps are required or not.
     */
    needsMipmaps(texture: Texture): boolean;
    /**
     * Frees internal resources when the given render target isn't
     * required anymore.
     *
     * @param {RenderTarget} renderTarget - The render target to destroy.
     */
    _destroyRenderTarget(renderTarget: RenderTarget): void;
    /**
     * Frees internal resource when the given texture isn't
     * required anymore.
     *
     * @param {Texture} texture - The texture to destroy.
     */
    _destroyTexture(texture: Texture): void;
    /**
     * Releases the GPU texture of the given texture and destroys it if no
     * other texture shares it.
     *
     * @private
     * @param {Texture} texture - The texture.
     */
    private _releaseTexture;
}
import DataMap from './DataMap.js';
import { Vector3 } from '../../math/Vector3.js';
