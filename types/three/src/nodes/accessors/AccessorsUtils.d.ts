import Node from "../core/Node.js";

export const TBNViewMatrix: Node;

export const parallaxDirection: Node<"vec3">;
export const parallaxUV: (uv: Node<"vec2">, scale: Node) => Node<"vec2">;

export const bentNormalView: Node;
