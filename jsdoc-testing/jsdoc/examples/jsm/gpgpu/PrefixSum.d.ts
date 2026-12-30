/**
    * A reusable GPU Prefix Sum which runs the most optimal prefix sum algorithm for the target device.
    * By default, this class will run an inclusive prefix sum on the GPU. Currently, prefix sums are
    * limited to one-dimensional data buffers ('float', 'int', 'uint') and will run either a serial or a reduce/scan prefix
    * sum depending on the capabilities of the client device.
    */
export class PrefixSum {
    /**
     * @param {StorageBufferAttribute} inputAttribute - The data buffer to sum.
     * @param {Object} [options={}] - Options that modify the behavior of the prefix sum.
     * @param {StorageBufferAttribute} [options.outputAttribute] - The attribute the prefix sum is written into.
     * Defaults to a new attribute matching the size and type of the input.
     * @param {boolean} [options.isInclusive=true] - A flag determining whether to execute an exclusive prefix sum instead of the default inclusive prefix sum.
     * @param {number} [options.workPerInvocation=4] - The number of vec4 elements read per invocation.
     * @param {number} [options.workgroupSize=64] - The workgroup size of the compute shaders.
     */
    constructor(inputAttribute: StorageBufferAttribute, options?: {
        outputAttribute?: StorageBufferAttribute | undefined;
        isInclusive?: boolean | undefined;
        workPerInvocation?: number | undefined;
        workgroupSize?: number | undefined;
    });
    _internalOutputAttribute: boolean;
    /**
     * The type of each individual data element.
     *
     * @type {string}
     */
    type: string;
    /**
     * The corresponding vector type for the prefix sum's scalar type.
     *
     * @type {string}
     */
    vecType: string;
    _scalarNode: any;
    _vectorNode: any;
    /**
     * The size of the data.
     *
     * @type {number}
     */
    count: number;
    /**
     * A flag designating whether the module will execute an exclusive or inclusive prefix sum.
     *
     * @type {number}
     */
    isInclusive: number;
    /**
     * The number of 4-dimensional vectors needed to fully represent the data in the data buffer.
     *
     * @type {number}
     */
    vecCount: number;
    /**
     * The number of 4-dimensional vectors that will be read from global storage in each invocation of the reduction/downsweep step.
     * Defaults to 4.
     *
     * @type {number}
    */
    workPerInvocation: number;
    /**
     * The number of unvectorized values to be read from the reduction buffer in each invocation of the spine/scan step.
     * Derived from workPerInvocation and thus defaults to 16.
     *
     * @type {number}
    */
    unvectorizedWorkPerInvocation: number;
    /**
     * The workgroup size of the compute shaders executed during the prefix sum.
     * If no workgroupSize is defined, the workgroupSize defaults to the minimumn between the number of elements in the
     * data buffer and 64.
     *
     * @type {number}
    */
    workgroupSize: number;
    /**
     * The maximum number of elements that will be read by an individual workgroup in the reduction step.
     * Calculated as the number of invocations in the workgroup by the work per invocation by VEC4_SIZE
     *
     * @type {number}
    */
    partitionSize: number;
    /**
     * The number of workgroups needed to properly execute the reduction and downsweepsteps.
     * Calculated as the number of partitions within the count of elements.
     *
     * @type {number}
    */
    numWorkgroups: number;
    /**
     * The number of invocations dispatched in each step of the prefix sum.
     *
     * @type {number}
    */
    dispatchSize: number;
    /**
     * A function that takes a renderer and either runs a prefix sum or uses the renderer
     * information to determine which prefix sum to run.
     *
     * @type {function(Renderer):void}
    */
    compute: (arg0: Renderer) => void;
    _storageBuffers: {};
    _computeFunctions: {};
    _utilityNodes: {};
    _createStorageBuffers(inputAttribute: any, outputAttribute: any, reductionAttribute: any): void;
    _createUtilityNodes(): void;
    _getSubgroupAlignedSize(): any;
    _createComputeFunctions(): void;
    _subgroupAlignedSizeBlock(subgroupAlignedSize: any, subgroupAllignedBlockCallback: any): void;
    _getSpineAlignedSize(): any;
    _getSpineAlignedBlock(spineAlignedSize: any, spineAlignedBlockCallback: any): void;
    _workPerInvocationLoop(callback: any): void;
    _workPerInvocationBlock(workgroupCallback: any, lastWorkgroupCallback: any): void;
    _getSingleThreadPrefixFn(): any;
    _getReduceFn(): any;
    _maskLowerBits(inputNode: any, maskNode: any): any;
    _getSpineScanShortFn(): any;
    _subgroupScanReductionBlock(getIndexOffsetFunction?: null): void;
    _getSpineScanLongFn(): any;
    _getDownsweepFn(): any;
    _handleSubgroupInfo(renderer: any): boolean;
    _computeInitial(renderer: any): void;
    _computeWithSingleInvocation(renderer: any): void;
    _computeWithSubgroups(renderer: any): void;
    /**
     * Frees the GPU-related resources allocated by this instance.
     */
    dispose(): void;
}
import { StorageBufferAttribute } from 'three/webgpu';
