/**
 * A loading screen for the startup of an app. When shown, it lists the files loaded by the default
 * loading manager and the GPU resources created by the renderer until its first frame. Then it fades
 * out and removes itself.
 *
 * ```js
 * const renderer = new THREE.WebGPURenderer();
 *
 * const loadingScreen = new LoadingScreen( renderer );
 * loadingScreen.show();
 * ```
 *
 * @three_import import { LoadingScreen } from 'three/addons/misc/LoadingScreen.js';
 */
export class LoadingScreen {
    /**
     * Constructs a new loading screen.
     *
     * @param {Renderer} renderer - The renderer whose first frame ends the loading.
     */
    constructor(renderer: Renderer);
    /**
     * The renderer whose first frame ends the loading.
     *
     * @type {Renderer}
     */
    renderer: Renderer;
    /**
     * The DOM element of the loading screen.
     *
     * @type {HTMLDivElement}
     */
    domElement: HTMLDivElement;
    /**
     * Whether the loading screen is shown, until it starts to fade out.
     *
     * @type {boolean}
     * @readonly
     * @default false
     */
    readonly visible: boolean;
    _disposed: boolean;
    _overlay: HTMLDivElement;
    _status: any;
    _count: any;
    _asset: any;
    _percent: any;
    _fill: any;
    _log: any;
    _files: number;
    _loadedFiles: number;
    _resources: number;
    _pending: any[];
    _completed: any[];
    _startup: any;
    _groups: Map<any, any>;
    _seen: WeakSet<object>;
    _endTimeout: number | null;
    _rows: Map<any, any>;
    _rowItems: WeakMap<object, any>;
    _order: any[];
    _logHeight: number;
    _logTimeout: number | null;
    _expireTimeout: number | null;
    _hideTimeout: number | null;
    _progress: number;
    _targetProgress: number;
    _time: number;
    _parameters: any;
    _untrack: () => void;
    /**
     * Shows the loading screen until the files are loaded and the renderer has drawn its first frame.
     * It is meant to be called once, when the app starts.
     *
     * @return {LoadingScreen} A reference to this loading screen.
     */
    show(): LoadingScreen;
    /**
     * Removes the loading screen. It is called automatically when the loading screen has faded out.
     */
    dispose(): void;
    /**
     * Tracks the loads of the loading manager and the first frame of the renderer until the loading ends.
     *
     * @private
     * @param {LoadingManager} manager - The loading manager.
     * @param {Info} info - The info of the renderer.
     */
    private _track;
    /**
     * Returns the pending item of a file.
     *
     * @private
     * @param {string} url - The URL of the file.
     * @return {Object|undefined} The item.
     */
    private _findPending;
    /**
     * Marks an item as completed.
     *
     * @private
     * @param {Object} item - The item.
     */
    private _complete;
    /**
     * Called when the loading manager starts a file.
     *
     * @private
     * @param {string} url - The URL of the file.
     */
    private _onStart;
    /**
     * Called when the loading manager has loaded a file, or failed to.
     *
     * @private
     * @param {string} url - The URL of the file.
     */
    private _onEnd;
    /**
     * Called when the loading manager failed to load a file.
     *
     * @private
     * @param {string} url - The URL of the file.
     */
    private _onError;
    /**
     * Lists the GPU resources created since the last call.
     *
     * @private
     */
    private _updateResources;
    /**
     * Ends the GPU startup, when the renderer draws its first frame on the screen.
     *
     * @private
     */
    private _finishStartup;
    /**
     * Ends the loading when the files are loaded and the first frame is drawn, and nothing else starts meanwhile.
     *
     * @private
     */
    private _checkEnd;
    /**
     * Shows 100% and the last rows of the log, then fades out.
     *
     * @private
     */
    private _finish;
    /**
     * Called every frame while the loading screen is shown.
     *
     * @private
     * @param {number} time - The time of the frame.
     */
    private _tick;
    /**
     * Updates the header and the log after a change of the loads.
     *
     * @private
     */
    private _update;
    /**
     * Starts the next step of the log, unless a step is running.
     *
     * @private
     */
    private _updateLog;
    /**
     * Returns the items of the log in their order.
     *
     * @private
     * @return {Array<Object>} The items.
     */
    private _getItems;
    /**
     * Moves the log one step closer to its items.
     *
     * @private
     */
    private _stepLog;
    /**
     * Starts the next step of the log when the animations of this step have ended.
     *
     * @private
     * @param {Array<Animation>} animations - The animations of this step.
     * @param {number} delay - The delay after the animations, in milliseconds.
     */
    private _waitStep;
    /**
     * Inserts the row of an item.
     *
     * @private
     * @param {Object} item - The item.
     * @param {Object|undefined} next - The item of the row below.
     * @param {boolean} animate - Whether the row opens its place.
     * @return {Array<Animation>} The animations.
     */
    private _insertRow;
    /**
     * Removes the row of an item.
     *
     * @private
     * @param {Object} item - The item.
     * @param {HTMLDivElement} row - The row.
     * @param {boolean} animate - Whether the row closes its place.
     * @param {boolean} [fade=false] - Whether the row fades out before.
     * @return {Array<Animation>} The animations.
     */
    private _closeRow;
    /**
     * Updates the texts and the status of a row.
     *
     * @private
     * @param {HTMLDivElement} row - The row.
     * @param {Object} item - The item.
     * @param {boolean} animate - Whether a check is drawn.
     * @param {boolean} [loading=false] - Whether the row is shown as loading.
     * @return {boolean} Whether a check is drawn.
     */
    private _updateRow;
    /**
     * Hides the parameters of the inspector, they appear when the loading is done.
     *
     * @private
     */
    private _hideParameters;
    /**
     * Shows the parameters of the inspector hidden by the loading screen.
     *
     * @private
     */
    private _showParameters;
}
