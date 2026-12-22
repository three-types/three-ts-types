/**
 * Renders shader materials into the faces of cube render targets and copies
 * equirectangular or cube textures into them. Used by {@link PMREMGenerator}
 * and {@link BackgroundBlurGenerator}.
 *
 * @private
 */
export class CubeMapGenerator {
    /**
     * Constructs a new cube map generator.
     *
     * @param {WebGLRenderer} renderer - The renderer.
     * @param {string} name - A prefix for the names of the two copy materials.
     */
    constructor(renderer: WebGLRenderer, name: string);
    _renderer: WebGLRenderer;
    _name: string;
    _cubeCamera: CubeCamera;
    _boxMesh: Mesh;
    _cubemapMaterial: ShaderMaterial | null;
    _equirectMaterial: ShaderMaterial | null;
    /**
     * Copies an equirectangular or cube texture into the first mip level of a cube render target.
     *
     * @param {Texture} texture - The equirectangular or cube texture.
     * @param {WebGLCubeRenderTarget} renderTarget - The render target.
     * @return {WebGLCubeRenderTarget} The render target.
     */
    fromTexture(texture: Texture, renderTarget: WebGLCubeRenderTarget): WebGLCubeRenderTarget;
    /**
     * Renders the box mesh with the given material into all six faces of a cube render target.
     *
     * @param {WebGLCubeRenderTarget} target - The render target.
     * @param {number} lod - The mip level to render into.
     * @param {ShaderMaterial} material - The material.
     */
    render(target: WebGLCubeRenderTarget, lod: number, material: ShaderMaterial): void;
    /**
     * Pre-compiles the shader that copies cube textures.
     */
    compileCubemapShader(): void;
    /**
     * Pre-compiles the shader that copies equirectangular textures.
     */
    compileEquirectangularShader(): void;
    /**
     * Frees the GPU-related resources allocated by this instance.
     */
    dispose(): void;
    _compileMaterial(material: any): void;
}
/**
 * Creates a half float cube render target for environment maps.
 *
 * @private
 * @param {number} size - The face size.
 * @param {boolean} generateMipmaps - Whether mipmaps are generated when the target is rendered to.
 * @param {boolean} depthBuffer - Whether the target has a depth buffer.
 * @return {WebGLCubeRenderTarget} The render target.
 */
export function createCubeRenderTarget(size: number, generateMipmaps: boolean, depthBuffer: boolean): WebGLCubeRenderTarget;
/**
 * Creates a material for {@link CubeMapGenerator#render}. Its fragment shader
 * receives the direction of the texel in the `vWorldDirection` varying.
 *
 * @private
 * @param {string} name - The name of the material.
 * @param {Object} uniforms - The uniforms.
 * @param {string} fragmentShader - The fragment shader.
 * @return {ShaderMaterial} The material.
 */
export function createCubeMaterial(name: string, uniforms: Object, fragmentShader: string): ShaderMaterial;
import { CubeCamera } from '../cameras/CubeCamera.js';
import { Mesh } from '../objects/Mesh.js';
import { ShaderMaterial } from '../materials/ShaderMaterial.js';
import { WebGLCubeRenderTarget } from '../renderers/WebGLCubeRenderTarget.js';
