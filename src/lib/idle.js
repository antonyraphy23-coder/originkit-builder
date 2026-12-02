// Pause looping animations (spinners, pulses, pings) while this window isn't focused or hovered.
// On a design canvas full of live copies, only the frame you're working in keeps animating.
// Only infinite animations are paused: one-off entrances (fade / slide in) always finish, so nothing gets stuck invisible.
const root = document.documentElement;
let hover = false, timer = 0;
const loops = () => document.getAnimations?.().filter(a => a.effect?.getTiming?.().iterations === Infinity) || [];
function sync() {
  const idle = document.hidden || !(hover || document.hasFocus());
  root.classList.toggle('idle', idle);
  clearInterval(timer);
  if (idle) { loops().forEach(a => a.pause()); timer = setInterval(() => loops().forEach(a => a.playState === 'running' && a.pause()), 2000); }   // catch loops that start later
  else loops().forEach(a => a.playState === 'paused' && a.play());
}
root.addEventListener('pointerenter', () => { hover = true; sync(); });
root.addEventListener('pointerleave', () => { hover = false; sync(); });
addEventListener('focus', sync); addEventListener('blur', sync);
document.addEventListener('visibilitychange', sync);
sync();
