import { frame, cancelFrame, type FrameData } from "motion";

// Same shape as motion's animate() controls, so custom and motion animations
// can be awaited and stopped the same way.
export type Playback = { finished: Promise<void>; stop: () => void };

// Runs `step` once per frame until it returns true.
// `step` receives dt (seconds since last frame) and should:
//   1. advance its own state using dt
//   2. apply that state to the object
//   3. return true when the animation is done
export function runUntil(step: (dt: number) => boolean): Playback {
  // 1. PROMISE: a way to tell the outside world "I'm done"
  let resolve!: () => void;
  const finished = new Promise<void>((r) => (resolve = r));

  // 2. TICK: runs once per frame
  const tick = ({ delta }: FrameData) => {
    const dt = Math.min(delta, 50) / 1000; // seconds, clamped so a tab switch can't cause a giant jump
    const done = step(dt);                 // advance + apply + check the condition
    if (done) {
      cancelFrame(tick); // 3. CLEANUP: leave the frame loop
      resolve();         //    and wake up whoever awaited us
    }
  };

  frame.update(tick, true); // `true` = run every frame, not just once

  // 4. HANDLE: lets a state machine kill it from outside
  return { finished, stop: () => cancelFrame(tick) };
}
