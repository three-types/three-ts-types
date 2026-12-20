export default VolumetricLightingModel;
/**
 * VolumetricLightingModel class extends the LightingModel to implement volumetric lighting effects.
 * This model calculates the scattering and transmittance of light through a volumetric medium.
 * The rays are marched from the camera to the back of the volume.
 * The model supports custom scattering and depth nodes to enhance the lighting effects.
 *
 * @augments LightingModel
 */
declare class VolumetricLightingModel extends LightingModel {
    /**
     * The anisotropy of the scattering.
     *
     * @private
     * @type {?Node<float>}
     * @default null
     */
    private _anisotropy;
    /**
     * The direction of the ray in view space, used by the anisotropic scattering.
     *
     * @private
     * @type {?Node<vec3>}
     * @default null
     */
    private _viewDirection;
    /**
     * Volumes also emit and absorb light when there are no lights.
     *
     * @param {LightsNode} lightsNode - The lights node.
     * @return {boolean} Whether the lighting model is required or not.
     */
    isRequired(): boolean;
    start(builder: any): void;
    direct({ lightNode, lightColor, lightDirection }: {
        lightNode: any;
        lightColor: any;
        lightDirection: any;
    }): void;
    directRectArea({ lightColor, lightPosition, halfWidth, halfHeight }: {
        lightColor: any;
        lightPosition: any;
        halfWidth: any;
        halfHeight: any;
    }, builder: any): void;
    finish(builder: any): void;
}
import LightingModel from '../core/LightingModel.js';
