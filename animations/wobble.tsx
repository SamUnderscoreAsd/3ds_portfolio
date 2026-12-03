import * as THREE from "three";
import { mouseCoords } from "@/types";
import { runUntil, type Playback } from "./runUntil";
import { config } from "@/config/config";

export default function Wobble(
  object: THREE.Object3D,
  getCoords: () => mouseCoords,
  isDone: () => boolean,
  maxTilt = config.wobble.maxTilt, //
  speed = config.wobble.speed, // how quickly it catches up to the mouse
): Playback {
  // Remember the rotation the object has when the wobble starts, and tilt around
  // that instead of around 0. After the intro spin, rotation.y is 2π (360°): it
  // looks the same as 0, but easing toward 0 would unwind a full turn backwards.
  const baseX = object.rotation.x;
  const baseY = object.rotation.y;

  return runUntil((dt) => {
    const { x, y } = getCoords(); // live mouse position every frame

    const targetY = baseY + x * maxTilt; // left/right → turn
    const targetX = baseX - y * maxTilt; // up/down → tilt (flip the sign if it feels inverted)

    // Fraction of the remaining distance to move this frame. Clamped to 1 so a
    // slow frame can't overshoot past the target.
    //
    // This is using lerp (linear interpolation), Essentially outputting a percentage value
    // of the target value. Leading to a 'lagging' effect to whatever the target value is.
    // Which in this case is the targetX/Y
    const k = THREE.MathUtils.clamp(speed * dt, 0, 1);
    object.rotation.y += (targetY - object.rotation.y) * k;
    object.rotation.x += (targetX - object.rotation.x) * k;

    return isDone();
  });
}
