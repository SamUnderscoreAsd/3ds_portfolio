import * as THREE from "three";
import { mouseCoords } from "@/types";
import { runUntil, type Playback } from "./runUntil";
import { config } from "@/config/config";

import { animate } from "motion";

export default function Zoom(
        camera: THREE.Camera, 
        speed: number,
        zoom: number, 
        target: number,
        isDone: ()=> boolean,
    ): Playback{
    return runUntil((dt) => {
        const k = THREE.MathUtils.clamp(speed * dt, 0, zoom);
        console.log("K: " + String(k))
        if(camera.position.z > target){
            camera.position.z -= k
        }
        else{
            return true
        }
    })
}