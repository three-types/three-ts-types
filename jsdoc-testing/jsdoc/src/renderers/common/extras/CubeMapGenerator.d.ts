/**
 * Creates a half float cube render target for environment maps.
 *
 * @private
 * @param {number} size - The face size.
 * @param {boolean} generateMipmaps - Whether mipmaps are generated when the target is rendered to.
 * @param {boolean} depthBuffer - Whether the target has a depth buffer.
 * @return {CubeRenderTarget} The render target.
 */
export function createCubeRenderTarget(size: number, generateMipmaps: boolean, depthBuffer: boolean): CubeRenderTarget;
/**
 * Creates a material for {@link CubeMapGenerator#render}. Its fragment node can
 * read the direction of the texel from `positionWorldDirection`.
 *
 * @private
 * @param {string} name - The name of the material.
 * @param {Object<string,Node>} uniforms - The uniforms, returned again by {@link getUniforms}.
 * @param {Node} fragmentNode - The fragment node.
 * @return {NodeMaterial} The material.
 */
export function createCubeMaterial(name: string, uniforms: {
    [x: string]: Node;
}, fragmentNode: Node): NodeMaterial;
/**
 * Returns the uniforms a material was created with.
 *
 * @private
 * @param {NodeMaterial} material - A material created by {@link createCubeMaterial}.
 * @return {Object<string,Node>} The uniforms.
 */
export function getUniforms(material: NodeMaterial): {
    [x: string]: Node;
};
export default CubeMapGenerator;
import CubeRenderTarget from '../CubeRenderTarget.js';
import NodeMaterial from '../../../materials/nodes/NodeMaterial.js';
/**
 * Renders node materials into the faces of cube render targets and copies
 * equirectangular or cube textures into them. Used by {@link PMREMGenerator}
 * and {@link BackgroundBlurGenerator}.
 *
 * @private
 */
declare class CubeMapGenerator {
    /**
     * Constructs a new cube map generator.
     *
     * @param {Renderer} renderer - The renderer.
     * @param {string} name - A prefix for the names of the two copy materials.
     */
    constructor(renderer: Renderer, name: string);
    _renderer: Renderer;
    _name: string;
    _cubeCamera: CubeCamera;
    _boxMesh: Mesh;
    _cubemapMaterial: NodeMaterial | null;
    _equirectMaterial: NodeMaterial | null;
    /**
     * Copies an equirectangular or cube texture into the first mip level of a cube render target.
     *
     * @param {Texture} texture - The equirectangular or cube texture.
     * @param {CubeRenderTarget} renderTarget - The render target.
     * @return {CubeRenderTarget} The render target.
     */
    fromTexture(texture: Texture, renderTarget: CubeRenderTarget): CubeRenderTarget;
    /**
     * Renders the box mesh with the given material into all six faces of a cube render target.
     *
     * @param {CubeRenderTarget} target - The render target.
     * @param {number} lod - The mip level to render into.
     * @param {NodeMaterial} material - The material.
     */
    render(target: CubeRenderTarget, lod: number, material: NodeMaterial): void;
    /**
     * Pre-compiles the shader that copies cube textures.
     *
     * @return {Promise} A Promise that resolves when the shader has been compiled.
     */
    compileCubemapShader(): Promise<any>;
    /**
     * Pre-compiles the shader that copies equirectangular textures.
     *
     * @return {Promise} A Promise that resolves when the shader has been compiled.
     */
    compileEquirectangularShader(): Promise<any>;
    /**
     * Frees the GPU-related resources allocated by this instance.
     */
    dispose(): void;
    _compileMaterial(material: any): Promise<void>;
}
import { CubeCamera } from '../../../cameras/CubeCamera.js';
import { Mesh } from '../../../objects/Mesh.js';
