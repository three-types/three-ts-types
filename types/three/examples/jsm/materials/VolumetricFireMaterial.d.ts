/**
 * Fire, which emits the light of a black body and is not lit. The `value` of the particles is their
 * heat in the range `[0, 1]`.
 *
 * @augments VolumetricParticlesMaterial
 * @three_import import { VolumetricFireMaterial } from 'three/addons/materials/VolumetricFireMaterial.js';
 */
export class VolumetricFireMaterial extends VolumetricParticlesMaterial {
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isVolumetricFireMaterial: boolean;
    /**
     * The radiance of the fire.
     *
     * @type {number}
     * @default 24
     */
    intensity: number;
    /**
     * The temperature of the coldest part in kelvin.
     *
     * @type {number}
     * @default 1000
     */
    temperatureMin: number;
    /**
     * The temperature of the hottest part in kelvin.
     *
     * @type {number}
     * @default 1880
     */
    temperatureMax: number;
    setupPoint(inputs: any): {
        density: any;
        value: any;
        height: any;
        lump: any;
    };
    setupShape(inputs: any): {
        shape: any;
        value: any;
        ridge: null;
        getRelief: null;
    };
    setupEmission(inputs: any): any;
}
import { VolumetricParticlesMaterial } from "./VolumetricParticlesMaterial.js";
