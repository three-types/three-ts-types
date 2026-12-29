import { Node, Vector3 } from "three/webgpu";

/**
 * Samples a precomputed 3D noise that repeats with a period of `1`. RGB holds three independent fields of gradient noise and
 * A holds billowy noise, all of them with several octaves.
 *
 * @tsl
 * @function
 * @param {Node<vec3>} uvw - The coordinates.
 * @return {Node<vec4>} The noise.
 */
export function tileableNoise(uvw: Node<"vec3"> | Vector3): Node<"vec4">;
