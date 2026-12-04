import Node from "../../core/Node.js";
import NodeBuilder from "../../core/NodeBuilder.js";

/**
 * Adds the RGB of an indirect source to the value, scaled down by the coverage in its alpha.
 *
 * @param {Node<vec3>} value - The radiance or irradiance gathered by the material.
 * @param {?Node<vec4>} source - The indirect source, or `null` for none.
 * @return {Node<vec3>} The combined value.
 */
export const applyIndirectCoverage: (value: Node<"vec3">, source: Node<"vec4"> | null) => Node<"vec3">;
/**
 * Like `applyIndirectCoverage()`, for a context provider that may be undefined.
 *
 * @param {Node<vec3>} value - The radiance or irradiance gathered by the material.
 * @param {?Function} provider - Returns the indirect source or `null`, e.g. `getIndirectDiffuse`.
 * @param {NodeBuilder} builder - The current node builder.
 * @return {Node<vec3>} The combined value.
 */
export const applyIndirectProviderCoverage: (
    value: Node<"vec3">,
    provider: ((builder: NodeBuilder) => Node<"vec4"> | null) | null | undefined,
    builder: NodeBuilder,
) => Node<"vec3">;
