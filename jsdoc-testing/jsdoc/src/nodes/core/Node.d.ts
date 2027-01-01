export default Node;
/**
 * Base class for all nodes.
 *
 * @augments EventDispatcher
 */
declare class Node extends EventDispatcher {
    static get type(): string;
    /**
     * Constructs a new node.
     *
     * @param {?string} nodeType - The node type.
     */
    constructor(nodeType?: string | null);
    /**
     * The node type. This represents the result type of the node (e.g. `float` or `vec3`).
     *
     * @type {?string}
     * @default null
     */
    nodeType: string | null;
    /**
     * The update type of the node's {@link Node#update} method. Possible values are listed in {@link NodeUpdateType}.
     *
     * @type {string}
     * @default 'none'
     */
    updateType: string;
    /**
     * The update type of the node's {@link Node#updateBefore} method. Possible values are listed in {@link NodeUpdateType}.
     *
     * @type {string}
     * @default 'none'
     */
    updateBeforeType: string;
    /**
     * The update type of the node's {@link Node#updateAfter} method. Possible values are listed in {@link NodeUpdateType}.
     *
     * @type {string}
     * @default 'none'
     */
    updateAfterType: string;
    /**
     * The version of the node. The version automatically is increased when {@link Node#needsUpdate} is set to `true`.
     *
     * @type {number}
     * @readonly
     * @default 0
     */
    readonly version: number;
    /**
     * The name of the node.
     *
     * @type {string}
     * @default ''
     */
    name: string;
    /**
     * Whether this node is global or not. This property is relevant for the internal
     * node caching system. All nodes which should be declared just once should
     * set this flag to `true` (a typical example is {@link AttributeNode}).
     *
     * @type {boolean}
     * @default false
     */
    global: boolean;
    /**
     * Create a list of parents for this node during the build process.
     *
     * @type {boolean}
     * @default false
     */
    parents: boolean;
    /**
     * Whether this node can be assigned. It is generated as an expression,
     * unless it is assigned, in which case it is declared as a variable where it was created.
     *
     * @type {boolean}
     * @default false
     */
    assignable: boolean;
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isNode: boolean;
    _inspectorNode: any;
    /**
     * The cache key of this node.
     *
     * @private
     * @type {?number}
     * @default null
     */
    private _cacheKey;
    /**
     * The UUID of the node.
     *
     * @type {string}
     * @default null
     * @private
     */
    private _uuid;
    /**
     * The cache key's version.
     *
     * @private
     * @type {number}
     * @default 0
     */
    private _cacheKeyVersion;
    /**
     * The state of the render pipeline that last called `setupPipeline()`.
     *
     * @private
     * @type {?Object}
     * @default null
     */
    private _pipelineState;
    /**
     * The unique ID of the node.
     *
     * @type {number}
     * @readonly
     */
    readonly id: number;
    /**
     * The stack trace of the node for debugging purposes.
     *
     * @type {?string}
     * @default null
     */
    stackTrace: string | null;
    /**
     * Whether this node allows caching its result in a temporary variable.
     * Caching is enabled by default. Override this method to disable it.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether temporary caching is allowed.
     */
    isCacheable(): boolean;
    /**
     * Whether this node is dead code, e.g. an assignment to a variable that is never read.
     * Dead code is not analyzed, generated nor updated.
     * Nodes are not dead code by default, since they can have side effects.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether this node is dead code.
     */
    isDeadCode(): boolean;
    /**
     * Makes this node assignable and adds it to the current stack,
     * so it can be declared where it was created if it is assigned later.
     * Only use it with nodes that are not shared, see {@link Node#assignable}.
     *
     * @return {Node} A reference to this node.
     */
    toAssignable(): Node;
    /**
     * Checks if this node is assignable without a forced declaration.
     *
     * @param {NodeBuilder} builder - The node builder.
     * @returns {boolean} Whether this node is assignable without a forced declaration.
     */
    isAssignable(builder: NodeBuilder): boolean;
    /**
     * Checks if this node is the target of an assignment.
     *
     * @param {NodeBuilder} builder - The node builder.
     * @returns {boolean} Whether this node is assigned.
     */
    isAssign(builder: NodeBuilder): boolean;
    /**
     * Declares the assignable node before the loops where it is used if it has no stack, and
     * decides if a value that cannot be cached must be evaluated once at its declaration.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @param {Object} data - The node data.
     * @param {Node} [valueNode=this] - The node that defines the value of the assignable node.
     */
    private _updateAssignable;
    /**
     * Whether `build()` declares this assignable node as a variable when it is assigned.
     * Nodes that wrap an assignable value, like {@link VarNode}, declare it themselves.
     *
     * @private
     * @return {boolean} Whether `build()` declares the assignable node.
     */
    private _declaresAssignable;
    /**
     * Declares a variable for this node in the current flow, initialized with the given snippet.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} snippet - The initial value.
     * @param {string} type - The variable type.
     * @param {boolean} readOnly - Whether the variable is read-only.
     * @param {string} property - The node data property that holds the variable.
     * @return {string} The property name of the variable.
     */
    private _declareVariable;
    /**
     * Whether this assignable node must be declared as a variable, because it is assigned
     * or must be evaluated once at its declaration.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @param {Object} nodeData - The node data.
     * @return {boolean} Whether the assignable node is a variable.
     */
    private _isVariable;
    /**
     * Generates an assignable node as a variable. The variable is declared the first
     * time it is generated, which is its stack position, and then referenced by name.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @param {Object} nodeData - The node data.
     * @param {?string} output - The output type.
     * @return {string} The generated shader string.
     */
    private _buildVariable;
    /**
     * Whether the generated value is a variable declared in the scope of the function,
     * so it keeps its value after the block where it was generated, e.g. a {@link VarNode}.
     *
     * @private
     * @return {boolean} Whether the generated value is a variable of the function scope.
     */
    private _isFunctionScope;
    /**
     * A generated value is only visible in the block where it was declared and in its inner blocks.
     * A variable of the function scope is also visible in a later block of the same parent and guard,
     * e.g. a second `if ( c )` of an immutable condition `c`, since that block only runs if its block ran.
     * This method discards the generated value if it is not visible in the current block.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @param {Object} nodeData - The node data.
     */
    private _checkFlowBlock;
    /**
     * Keeps the block where a value was generated, so it is only reused where it is visible.
     * A global node is a declaration visible in any block, unless it emitted code in this block.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @param {Object} nodeData - The node data.
     * @param {boolean} isCached - Whether the value was generated before.
     * @param {number} flowCodeLength - The length of the flow code before the value was generated.
     */
    private _setFlowBlock;
    /**
     * Set this property to `true` when the node should be regenerated.
     *
     * @type {boolean}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value: boolean);
    /**
     * The UUID of the node.
     *
     * @type {string}
     * @readonly
     */
    readonly get uuid(): string;
    /**
     * The type of the class. The value is usually the constructor name.
     *
     * @type {string}
     * @readonly
     */
    readonly get type(): string;
    /**
     * Convenient method for defining {@link Node#update}.
     *
     * @param {Function} callback - The update method.
     * @param {string} updateType - The update type.
     * @return {Node} A reference to this node.
     */
    onUpdate(callback: Function, updateType: string): Node;
    /**
     * The method can be implemented to update the node's internal state when it is used to render an object.
     * The {@link Node#updateType} property defines how often the update is executed.
     *
     * @abstract
     * @param {NodeFrame} frame - A reference to the current node frame.
     * @return {?boolean} An optional bool that indicates whether the implementation actually performed an update or not (e.g. due to caching).
     */
    update(): boolean | null;
    /**
     * Convenient method for defining {@link Node#update}. Similar to {@link Node#onUpdate}, but
     * this method automatically sets the update type to `FRAME`.
     *
     * @param {Function} callback - The update method.
     * @return {Node} A reference to this node.
     */
    onFrameUpdate(callback: Function): Node;
    /**
     * Convenient method for defining {@link Node#update}. Similar to {@link Node#onUpdate}, but
     * this method automatically sets the update type to `RENDER`.
     *
     * @param {Function} callback - The update method.
     * @return {Node} A reference to this node.
     */
    onRenderUpdate(callback: Function): Node;
    /**
     * Convenient method for defining {@link Node#update}. Similar to {@link Node#onUpdate}, but
     * this method automatically sets the update type to `OBJECT`.
     *
     * @param {Function} callback - The update method.
     * @return {Node} A reference to this node.
     */
    onObjectUpdate(callback: Function): Node;
    /**
     * Convenient method for defining {@link Node#updateReference}.
     *
     * @param {Function} callback - The update method.
     * @return {Node} A reference to this node.
     */
    onReference(callback: Function): Node;
    /**
     * Nodes might refer to other objects like materials. This method allows to dynamically update the reference
     * to such objects based on a given state (e.g. the current node frame or builder).
     *
     * @param {any} state - This method can be invocated in different contexts so `state` can refer to any object type.
     * @return {any} The updated reference.
     */
    updateReference(): any;
    /**
     * By default this method returns the value of the {@link Node#global} flag. This method
     * can be overwritten in derived classes if an analytical way is required to determine the
     * global cache referring to the current shader-stage.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether this node is global or not.
     */
    isGlobal(): boolean;
    /**
     * Returns the child nodes of this node.
     *
     * @return {Array<Node>} The child nodes.
     */
    getChildren(): Array<Node>;
    /**
     * Calling this method dispatches the `dispose` event. This event can be used
     * to register event listeners for clean up tasks.
     */
    dispose(): void;
    /**
     * Callback for {@link Node#traverse}.
     *
     * @callback traverseCallback
     * @param {Node} node - The current node.
     */
    /**
     * Can be used to traverse through the node's hierarchy.
     *
     * @param {traverseCallback} callback - A callback that is executed per node.
     * @param {Set<Node>} [visited=new Set()] - The nodes already visited, to avoid circular references.
     */
    traverse(callback: (node: Node) => any, visited?: Set<Node>): void;
    /**
     * Returns the child nodes of this node.
     *
     * @private
     * @param {Set<Node>} [ignores=new Set()] - A set of nodes to ignore during the search to avoid circular references.
     * @returns {Array<Object>} An array of objects describing the child nodes.
     */
    private _getChildren;
    /**
     * Returns the cache key for this node.
     *
     * @param {boolean} [force=false] - When set to `true`, a recomputation of the cache key is forced.
     * @param {Set<Node>} [ignores=null] - A set of nodes to ignore during the computation of the cache key.
     * @return {number} The cache key of the node.
     */
    getCacheKey(force?: boolean, ignores?: Set<Node>): number;
    /**
     * Generate a custom cache key for this node.
     *
     * @return {number} The cache key of the node.
     */
    customCacheKey(): number;
    /**
     * Returns the hash of the node which is used to identify the node. By default it's
     * the {@link Node#uuid} however derived node classes might have to overwrite this method
     * depending on their implementation.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {number|string} The hash.
     */
    getHash(): number | string;
    /**
     * Returns the update type of {@link Node#update}.
     *
     * @param {NodeFrame} [frame] - The current node frame.
     * @return {NodeUpdateType} The update type.
     */
    getUpdateType(): {
        NONE: string;
        FRAME: string;
        RENDER: string;
        OBJECT: string;
    };
    /**
     * Returns the update type of {@link Node#updateBefore}.
     *
     * @param {NodeFrame} [frame] - The current node frame.
     * @return {NodeUpdateType} The update type.
     */
    getUpdateBeforeType(): {
        NONE: string;
        FRAME: string;
        RENDER: string;
        OBJECT: string;
    };
    /**
     * Returns the update type of {@link Node#updateAfter}.
     *
     * @param {NodeFrame} [frame] - The current node frame.
     * @return {NodeUpdateType} The update type.
     */
    getUpdateAfterType(): {
        NONE: string;
        FRAME: string;
        RENDER: string;
        OBJECT: string;
    };
    /**
     * Certain types are composed of multiple elements. For example a `vec3`
     * is composed of three `float` values. This method returns the type of
     * these elements.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {string} The type of the node.
     */
    getElementType(builder: NodeBuilder): string;
    /**
     * Returns the node member type for the given name.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} name - The name of the member.
     * @return {string} The type of the node.
     */
    getMemberType(): string;
    /**
     * Returns the node's type.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} [output=null] - The output of the node.
     * @return {string} The type of the node.
     */
    getNodeType(builder: NodeBuilder, output?: string): string;
    /**
     * Returns the node's type.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} [output=null] - The output of the node.
     * @return {string} The type of the node.
     */
    generateNodeType(builder: NodeBuilder, output?: string): string;
    /**
     * This method is used during the build process of a node and ensures
     * equal nodes are not built multiple times but just once. For example if
     * `attribute( 'uv' )` is used multiple times by the user, the build
     * process makes sure to process just the first node. It also handles
     * node overrides if an override context is set.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {Node} The shared node if possible. Otherwise `this` is returned.
     */
    getShared(builder: NodeBuilder): Node;
    /**
     * Returns the number of elements in the node array.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {?number} The number of elements in the node array.
     */
    getArrayCount(): number | null;
    /**
     * Represents the setup stage which is the first step of the build process, see {@link Node#build} method.
     * This method is often overwritten in derived modules to prepare the node which is used as a node's output/result.
     * If an output node is prepared, then it must be returned in the `return` statement of the derived module's setup function.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {?Node} The output node.
     */
    setup(builder: NodeBuilder): Node | null;
    /**
     * Represents the analyze stage which is the second step of the build process, see {@link Node#build} method.
     * This stage analyzes the node hierarchy and ensures descendent nodes are built.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {?Node} output - The target output node.
     */
    analyze(builder: NodeBuilder, output?: Node | null): void;
    /**
     * Represents the generate stage which is the third step of the build process, see {@link Node#build} method.
     * This state builds the output node and returns the resulting shader string.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {?string} [output] - Can be used to define the output type.
     * @return {?string} The generated shader string.
     */
    generate(builder: NodeBuilder, output?: string | null): string | null;
    /**
     * The method can be implemented to update the node's internal state before it is used to render an object.
     * The {@link Node#updateBeforeType} property defines how often the update is executed.
     *
     * @abstract
     * @param {NodeFrame} frame - A reference to the current node frame.
     * @return {?boolean} An optional bool that indicates whether the implementation actually performed an update or not (e.g. due to caching).
     */
    updateBefore(): boolean | null;
    /**
     * The method can be implemented to update the node's internal state after it was used to render an object.
     * The {@link Node#updateAfterType} property defines how often the update is executed.
     *
     * @abstract
     * @param {NodeFrame} frame - A reference to the current node frame.
     * @return {?boolean} An optional bool that indicates whether the implementation actually performed an update or not (e.g. due to caching).
     */
    updateAfter(): boolean | null;
    /**
     * Registers the inspector node added with `toInspector()` in the builder, so it is updated every frame.
     * Nodes that override `build()` without always calling `super.build()` must call this method.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     */
    private _setupInspector;
    /**
     * The method can be implemented to set up the resources that all materials using the node share,
     * like the internal materials of an effect.
     *
     * In contrast to {@link Node#setup}, which is called by each material and defines the output and the
     * dependencies of the node, this method is called once per update of the render pipeline, so the
     * materials of a scene that sample an effect don't rebuild it. If the node is not part of a render
     * pipeline, it is called by each material as well.
     *
     * @abstract
     * @param {NodeBuilder} builder - The current node builder.
     */
    setupPipeline(): void;
    /**
     * Whether {@link Node#setupPipeline} is implemented and must be called.
     *
     * @private
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether {@link Node#setupPipeline} must be called.
     */
    private _needsPipelineSetup;
    /**
     * This method performs the build of a node. The behavior and return value depend on the current build stage:
     * - **setup**: Prepares the node and its children for the build process. This process can also create new nodes. Returns the node itself or a variant.
     * - **analyze**: Analyzes the node hierarchy for optimizations in the code generation stage. Returns `null`.
     * - **generate**: Generates the shader code for the node. Returns the generated shader string.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {?(string|Node)} [output=null] - Can be used to define the output type.
     * @return {?(Node|string)} The result of the build process, depending on the build stage.
     */
    build(builder: NodeBuilder, output?: (string | Node) | null): (Node | string) | null;
    /**
     * Returns the child nodes as a JSON object.
     *
     * @return {Generator<Object>} An iterable list of serialized child objects as JSON.
     */
    getSerializeChildren(): Generator<Object>;
    /**
     * Serializes the node to JSON.
     *
     * @param {Object} json - The output JSON object.
     */
    serialize(json: Object): void;
    /**
     * Deserializes the node from the given JSON.
     *
     * @param {Object} json - The JSON object.
     */
    deserialize(json: Object): void;
    /**
     * Serializes the node into the three.js JSON Object/Scene format.
     *
     * @param {?Object} meta - An optional JSON object that already holds serialized data from other scene objects.
     * @return {Object} The serialized node.
     */
    toJSON(meta: Object | null): Object;
}
declare namespace Node {
    let captureStackTrace: boolean;
}
import { EventDispatcher } from '../../core/EventDispatcher.js';
