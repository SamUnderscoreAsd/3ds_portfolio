import { animate } from "motion";
import * as THREE from 'three';
// Designed to accept the GLTF ds model's parent mesh which is a cube
// and then applies a rotation animation to it dependeing on the current mode.
// Returns motion's controls so callers can `await` it (or call .stop()).
// Note: in spinMode the animation repeats forever, so awaiting it never resolves.
export default function rotateDSCube(ds: THREE.Mesh, spinMode: boolean) {
  if (spinMode) {
    return animate(
      ds,
      { rotateY: 360 },
      { duration: 2, repeat: Infinity, ease: "linear" }
    )
  }
  else {
    return animate(
      ds,
      { rotateY: 360 },
      { duration: 5, repeat: 0, ease: "backOut" }
    )
  }
}
