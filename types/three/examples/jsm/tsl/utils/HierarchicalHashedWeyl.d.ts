/**
 * Returns a TSL function that samples four independently seeded dimensions of Hierarchical Hashed Weyl.
 *
 * @param {UniformNode<Vector2>} resolution
 * @param {number} [seed=0] - Seeds the dimensions so each pass gets independent noise.
 * @return {Function} Takes a uv and a frame or sample index, returns a `vec4` of samples in [0,1).
 */
export function bindHierarchicalHashedWeyl(resolution: UniformNode<Vector2>, seed?: number): Function;
export function hierarchicalHashedWeyl(
    coordinate: Node<vec2>,
    index: Node<any>,
    seed: number,
    step?: number,
): Node<float>;
