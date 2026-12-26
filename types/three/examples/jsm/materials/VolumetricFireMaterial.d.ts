import { VolumetricParticlesMaterial, VolumetricParticlesMaterialParameters } from "./VolumetricParticlesMaterial.js";

export interface VolumetricFireMaterialParameters extends VolumetricParticlesMaterialParameters {
    intensity?: number | undefined;
    temperatureMin?: number | undefined;
    temperatureMax?: number | undefined;
}

/**
 * Fire, which emits the light of a black body and is not lit. The `value` of the particles is their
 * heat in the range `[0, 1]`.
 *
 * @augments VolumetricParticlesMaterial
 * @three_import import { VolumetricFireMaterial } from 'three/addons/materials/VolumetricFireMaterial.js';
 */
export class VolumetricFireMaterial extends VolumetricParticlesMaterial {
    /**
     * Constructs a new volumetric fire material.
     *
     * @param {Object} [parameters] - The configuration parameter.
     */
    constructor(parameters?: VolumetricFireMaterialParameters);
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
}
