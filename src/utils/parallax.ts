// Moves the layers of a scene with the pointer. The custom properties --hero-x and --hero-y of the
// stage hold the pointer's position over it, from -1 at the left or top edge to 1 at the right or
// bottom edge, eased toward the pointer one frame at a time; the stylesheet turns them into the
// shift of each layer. --hero-spread is -1 with the pointer over the center line, 1 at the left
// or right edge and 0 at rest. A touch pointer, or a visitor who asks for reduced motion, leaves the scene
// still. Returns the function that removes the listeners.

const EASE = 0.007;
const SETTLE = 0.002;

const clamp = (value: number): number => Math.min(1, Math.max(-1, value));

export function trackPointer(area: HTMLElement, stage: HTMLElement): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => undefined;
  }

  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let spread = 0;
  let targetSpread = 0;
  let frame = 0;

  const step = () => {
    x += (targetX - x) * EASE;
    y += (targetY - y) * EASE;
    spread += (targetSpread - spread) * EASE;
    const settled =
      Math.abs(targetX - x) < SETTLE &&
      Math.abs(targetY - y) < SETTLE &&
      Math.abs(targetSpread - spread) < SETTLE;
    if (settled) {
      x = targetX;
      y = targetY;
      spread = targetSpread;
    }
    stage.style.setProperty('--hero-x', x.toFixed(4));
    stage.style.setProperty('--hero-y', y.toFixed(4));
    stage.style.setProperty('--hero-spread', spread.toFixed(4));
    frame = settled ? 0 : requestAnimationFrame(step);
  };

  const aim = (nextX: number, nextY: number, nextSpread: number) => {
    targetX = nextX;
    targetY = nextY;
    targetSpread = nextSpread;
    if (frame === 0) {
      frame = requestAnimationFrame(step);
    }
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') {
      return;
    }
    const box = stage.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) {
      return;
    }
    const pointerX = clamp(((event.clientX - box.left) / box.width) * 2 - 1);
    const pointerY = clamp(((event.clientY - box.top) / box.height) * 2 - 1);
    aim(pointerX, pointerY, Math.abs(pointerX) * 2 - 1);
  };

  const onLeave = () => aim(0, 0, 0);

  area.addEventListener('pointermove', onMove);
  area.addEventListener('pointerleave', onLeave);

  return () => {
    area.removeEventListener('pointermove', onMove);
    area.removeEventListener('pointerleave', onLeave);
    cancelAnimationFrame(frame);
  };
}
