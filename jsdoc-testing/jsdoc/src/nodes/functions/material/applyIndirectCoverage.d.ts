export function applyIndirectCoverage(value: Node<vec3>, source: Node<vec4> | null): Node<vec3>;
export function getIndirectDiffuseNode({ context, material }: NodeBuilder): Node<vec4> | null;
export function getIndirectSpecularNode({ context, material }: NodeBuilder): Node<vec4> | null;
