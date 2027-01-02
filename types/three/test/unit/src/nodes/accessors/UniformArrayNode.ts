import { uniformArray } from "three/tsl";
import * as THREE from "three/webgpu";

const weights = uniformArray([0, 0.5, 1], "float");
weights.array; // $ExpectType unknown[]
weights.array[0] = 0.25;

const positions = uniformArray([new THREE.Vector4()], "vec4");
(positions.array[0] as THREE.Vector4).set(1, 2, 3, 4);

const deferred = uniformArray(null, "vec3");
deferred.array = [new THREE.Vector3()];
