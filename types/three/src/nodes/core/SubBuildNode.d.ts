import Node from "./Node.js";

declare class SubBuildNodeInterface<TNodeType> extends Node {
    node: Node<TNodeType>;
    name: string;

    readonly isSubBuildNode: true;
}

declare const SubBuildNode: {
    new<TNodeType>(node: Node<TNodeType>, name: string, nodeType?: string | null): SubBuildNode<TNodeType>;
};

type SubBuildNode<TNodeType = unknown> = SubBuildNodeInterface<TNodeType> & Node<TNodeType>;

export default SubBuildNode;

export const subBuild: <TNodeType>(
    node: Node<TNodeType>,
    name: string,
    type?: string | null,
) => SubBuildNode<TNodeType>;
