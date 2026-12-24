import { Node, TextureNode } from "three/webgpu";

/**
 * @module parallaxOcclusionMapping
 * @three_import import { parallaxOcclusionMapping } from 'three/addons/tsl/utils/parallaxOcclusionMapping.js';
 */
/**
 * Marches the view ray through a height map in tangent space. White is at
 * the mesh surface and black is recessed by the full scale. The result
 * contains the displaced UV in xy and the normalized recess depth in z.
 * The mesh silhouette and fragment depth are unchanged unless the caller
 * provides additional geometry or a depth node.
 *
 * @tsl
 * @function
 * @param {TextureNode} heightMap - Height texture, sampled in the red channel.
 * @param {Node<vec2>} uv - Surface texture coordinates.
 * @param {Node<float>|Node<vec2>} scale - Maximum recess in UV units.
 * @param {Object} [options] - The options.
 * @param {Node<int>} [options.layers=int(32)] - Maximum number of layers at grazing angles.
 * @param {boolean} [options.binaryRefine=true] - Whether to refine the hit with a binary search. Interpolating instead saves five samples but is less smooth on steep slopes.
 * @return {Node<vec3>} Displaced UV and normalized depth.
 */
export const parallaxOcclusionMapping: (
    heightMap: TextureNode,
    uv: Node<"vec2">,
    scale: Node<"float"> | Node<"vec2">,
    options?: {
        layers?: Node<"int"> | undefined;
        binaryRefine?: boolean | undefined;
    },
) => Node<"vec3">;
