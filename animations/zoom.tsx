import * as THREE from "three";
import { mouseCoords } from "@/types";
import { runUntil, type Playback } from "./runUntil";
import { config } from "@/config/config";

export default function Zoom(
        camera: THREE.Camera, 
        zoom: number, 
        isDone: ()=> boolean,
        speed: number,
    ): Playback{
    return runUntil((dt) => {
        const k = THREE.MathUtils.clamp(speed * dt, 0, .3);
        camera.position.z -= k
        
        return isDone();
    })
}