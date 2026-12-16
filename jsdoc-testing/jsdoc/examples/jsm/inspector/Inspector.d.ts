export class Inspector extends RendererInspector {
    constructor(options?: {});
    nonce: any;
    statsData: Map<any, any>;
    profiler: Profiler;
    performance: Performance;
    memory: Memory;
    console: Console;
    parameters: Parameters;
    viewer: Viewer;
    timeline: Timeline;
    settings: Settings;
    once: {};
    extensionsData: WeakMap<object, any>;
    previousConsoleFunction: Function | null | undefined;
    _domObserver: any;
    displayCycle: {
        text: {
            needsUpdate: boolean;
            duration: number;
            time: number;
        };
        graph: {
            needsUpdate: boolean;
            duration: number;
            time: number;
        };
        toggleGraph: {
            needsUpdate: boolean;
            duration: number;
            time: number;
        };
    };
    get domElement(): HTMLDivElement | undefined;
    isVertical(): boolean | undefined;
    onExtension(name: any, callback: any): this;
    hide(): void;
    show(): void;
    setVisible(value: any): this;
    getVisible(): boolean;
    getSize(): {
        width: number;
        height: number;
    };
    setActiveTab(tab: any): this;
    setHorizontalAlign(value: any): this;
    setVerticalAlign(value: any): this;
    addTab(tab: any): this;
    removeTab(tab: any): this;
    setActiveExtension(name: any, value: any): this;
    resolveConsoleOnce(type: any, message: any): void;
    resolveConsole(type: any, message: any, stackTrace?: null): void;
    setRenderer(renderer: any): this;
    createParameters(name: any): {
        parameters: any;
        paramList: import("./ui/Item.js").Item;
        objects: any[];
        close(): /*elided*/ any;
        name(name: any): /*elided*/ any;
        show(): /*elided*/ any;
        hide(): /*elided*/ any;
        add(object: any, property: any, ...params: any[]): import("./ui/Values.js").ValueNumber | import("./ui/Values.js").ValueCheckbox | import("./ui/Values.js").ValueSlider | import("./ui/Values.js").ValueSelect | import("./ui/Values.js").ValueButton | import("./ui/Values.js").ValueString | null;
        _addInfo(editor: any, itemNode: any): void;
        _addParameter(object: any, property: any, editor: any, subItem: any): void;
        _getShareKey(property: any): any;
        _registerParameter(object: any, property: any, editor: any, subItem: any): void;
        addString(object: any, property: any): import("./ui/Values.js").ValueString;
        addFolder(name: any): /*elided*/ any;
        addBoolean(object: any, property: any): import("./ui/Values.js").ValueCheckbox;
        addSelect(object: any, property: any, options: any): import("./ui/Values.js").ValueSelect;
        addColor(object: any, property: any): import("./ui/Values.js").ValueColor;
        addSlider(object: any, property: any, min?: number, max?: number, step?: number): import("./ui/Values.js").ValueSlider;
        addNumber(object: any, property: any, ...params: any[]): import("./ui/Values.js").ValueNumber;
        addButton(object: any, property: any): import("./ui/Values.js").ValueButton;
    };
    /**
     * Returns a shareable URL for the current example parameter values.
     *
     * Query keys join group names, folder names, and control names with dots.
     * Controls use their display name when set, or their internal property name.
     * For example, `Clipping+settings.planeX.constant=0.35` sets the `constant`
     * control in `planeX`. Keys and values use standard URL search parameter encoding.
     *
     * Booleans use `true` or `false` and colors use hexadecimal RGB, such as `ff8800`.
     * Select controls use option labels for named choices and option values for arrays.
     *
     * @return {string} The URL with the current parameter values in its query string.
     */
    getParametersURL(): string;
    getStatsData(cid: any): any;
    resolveStats(stats: any): void;
    getNodes(): any[] | null;
    getAverageDeltaTime(statsData: any, property: any, frames?: number | undefined): number;
    resolveFrame(frame: any): void;
    updateCycle(cycle: any): void;
}
import { getItem } from './Storage.js';
import { setItem } from './Storage.js';
import { RendererInspector } from './RendererInspector.js';
import { Profiler } from './ui/Profiler.js';
import { Performance } from './tabs/Performance.js';
import { Memory } from './tabs/Memory.js';
import { Console } from './tabs/Console.js';
import { Parameters } from './tabs/Parameters.js';
import { Viewer } from './tabs/Viewer.js';
import { Timeline } from './tabs/Timeline.js';
import { Settings } from './tabs/Settings.js';
export { getItem, setItem };
