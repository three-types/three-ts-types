/**
 * Blurs an environment map with an angular Gaussian. The result is a cube render
 * target sized to the blur, between 16 and 256 pixels, that is meant to be read
 * with a cubic filter.
 *
 * The renderer uses it for `Scene.backgroundBlurriness`.
 *
 * @private
 */
export class BackgroundBlurGenerator {
    /**
     * Constructs a new background blur generator.
     *
     * @param {WebGLRenderer} renderer - The renderer.
     */
    constructor(renderer: WebGLRenderer);
    _cubeMapGenerator: CubeMapGenerator;
    _sourceTarget: any;
    _sourceTexture: any;
    _sourceVersion: number;
    _blurMaterial: import("../Three.Core.js").ShaderMaterial | null;
    /**
     * Blurs an equirectangular or cube texture.
     *
     * @param {Texture} texture - The equirectangular or cube texture.
     * @param {number} blurriness - The blur amount in the `[0, 1]` range, see `Scene.backgroundBlurriness`.
     * @param {?WebGLCubeRenderTarget} [renderTarget=null] - A previous result to reuse. It is replaced when the blur needs another size.
     * @return {WebGLCubeRenderTarget} The blurred environment.
     */
    fromTexture(texture: Texture, blurriness: number, renderTarget?: WebGLCubeRenderTarget | null): WebGLCubeRenderTarget;
    /**
     * Forgets the capture of a texture, so that it is captured again the next
     * time it is blurred. Must be called when the texture is disposed.
     *
     * @param {Texture} texture - The disposed texture.
     */
    release(texture: Texture): void;
    /**
     * Frees the GPU-related resources allocated by this instance. The blurred
     * environments it returned belong to the caller and are not disposed.
     */
    dispose(): void;
    /**
     * Returns the mipmapped cube map the blur reads from, capturing the texture
     * into it when it is not the one captured last.
     *
     * @private
     * @param {Texture} texture - The equirectangular or cube texture.
     * @return {WebGLCubeRenderTarget} The source.
     */
    private _getSourceTarget;
}
import { CubeMapGenerator } from './CubeMapGenerator.js';
