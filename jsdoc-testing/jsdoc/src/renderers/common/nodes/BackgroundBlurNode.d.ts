export default BackgroundBlurNode;
export function backgroundBlur(generator: any): any;
/**
 * Represents the blurred background of a scene: an angular Gaussian blur of
 * `Scene.background` that is baked again whenever the texture or
 * `Scene.backgroundBlurriness` changes.
 *
 * @private
 * @augments Node
 */
declare class BackgroundBlurNode extends Node {
    /**
     * Constructs a new background blur node.
     *
     * @param {BackgroundBlurGenerator} generator - The generator that bakes the blur. It belongs to the renderer.
     */
    constructor(generator: BackgroundBlurGenerator);
    /**
     * The generator that bakes the blur.
     *
     * @type {BackgroundBlurGenerator}
     */
    generator: BackgroundBlurGenerator;
    _defaultTexture: CubeTexture;
    _cubeTextureNode: import("../../../nodes/accessors/CubeTextureNode.js").default;
    _renderTarget: any;
    _texture: any;
    _version: number;
    _blurriness: number;
    _onTextureDispose: () => void;
    updateBefore({ renderer, scene }: {
        renderer: any;
        scene: any;
    }): false | undefined;
    setup(builder: any): any;
}
import Node from '../../../nodes/core/Node.js';
import { CubeTexture } from '../../../textures/CubeTexture.js';
