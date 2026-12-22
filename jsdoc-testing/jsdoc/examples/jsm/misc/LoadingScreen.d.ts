/**
 * A loading screen for the startup of an app. When shown, it follows the files loaded by the default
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
    _files: number;
    _loadedFiles: number;
    _resources: number;
    _pending: any[];
    _startup: boolean;
    _resource: string;
    _seen: WeakSet<object>;
    _endTimeout: number | null;
    _hideTimeout: any;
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
     * Counts the GPU resources created since the last call.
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
     * Shows 100% and the check, then fades out.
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
     * Updates the texts and the progress after a change of the loads.
     *
     * @private
     */
    private _update;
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
