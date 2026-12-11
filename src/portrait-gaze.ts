// Fixed eyelid curves traced in the portrait's original 800px coordinate system.
const openings = [
  { iris: 325, upperX: 324, upperY: 275.8, lowerX: 322, lowerY: 295.3 },
  { iris: 454, upperX: 452, upperY: 273.8, lowerX: 455, lowerY: 292.6 },
];
const band = { left: 290, top: 269, width: 200, height: 30 };
const travel = 4.5;

function makeLayer() {
  const layer = document.createElement('canvas');
  layer.width = band.width;
  layer.height = band.height;
  return layer;
}

function eyePainter(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const target = canvas.getContext('2d');
  const eyes = makeLayer();
  const mask = makeLayer();
  const ink = eyes.getContext('2d', { willReadFrequently: true });
  const matte = mask.getContext('2d');
  if (!target || !ink || !matte) return;

  const { left, top, width, height } = band;
  ink.drawImage(image, -left, -top, canvas.width, canvas.height);
  const original = ink.getImageData(0, 0, width, height);
  const texture = ink.createImageData(width, height);
  const aperture = matte.createImageData(width, height);

  for (const eye of openings) {
    for (let x = eye.iris - 31; x <= eye.iris + 31; x++) {
      const upper = eye.upperY + .014 * (x - eye.upperX) ** 2;
      const lower = eye.lowerY - .009 * (x - eye.lowerX) ** 2;
      if (lower <= upper) continue;
      // The soft side edges are in the whites, beyond the full travel of each iris.
      const side = Math.min(1, Math.max(0, (26 - Math.abs(x - eye.iris)) / 7));
      for (let row = 0; row < height; row++) {
        const y = top + row;
        const pixel = (row * width + x - left) * 4;
        // Extend the interior under the fixed lids so their outline cannot slide into view.
        const sampleY = Math.max(Math.ceil(upper), Math.min(Math.floor(lower), y));
        const source = ((sampleY - top) * width + x - left) * 4;
        texture.data.set(original.data.subarray(source, source + 4), pixel);
        const inside = Math.min(1, Math.max(0, Math.min(y - upper, lower - y) + .5));
        aperture.data[pixel + 3] = Math.round(255 * inside * side);
      }
    }
  }
  ink.putImageData(texture, 0, 0);
  matte.putImageData(aperture, 0, 0);

  return (offset: number) => {
    target.save();
    target.beginPath();
    target.rect(left, top, width, height);
    target.clip();
    target.clearRect(left, top, width, height);
    // Both irises and their catchlights move on one strip with one horizontal translation.
    target.drawImage(eyes, left + offset, top);
    target.globalCompositeOperation = 'destination-in';
    target.drawImage(mask, left, top);
    target.restore();
  };
}

export function trackPortraitGaze(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (!reduced) return;
  const lifetime = new AbortController();
  const options = { passive: true, signal: lifetime.signal };
  let tracking: AbortController | undefined;
  let paint: ReturnType<typeof eyePainter>;
  let source = '';
  let pointerX: number | null = null;
  let frame = 0, lastTime = 0, offset = 0;

  function reset() {
    cancelAnimationFrame(frame);
    frame = lastTime = offset = 0;
    canvas.removeAttribute('data-looking');
  }
  function stop() {
    tracking?.abort();
    tracking = undefined;
    pointerX = null;
    reset();
  }
  function schedule() {
    if (pointerX !== null && !frame) frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    if (pointerX === null || !image.complete || !image.naturalWidth) return;
    const rect = image.getBoundingClientRect();
    if (!rect.width || rect.bottom <= 0 || rect.top >= innerHeight) { reset(); return; }
    if (source !== image.currentSrc) {
      source = image.currentSrc;
      paint = eyePainter(canvas, image);
    }
    if (!paint) return;
    const distance = pointerX - (rect.left + rect.width * .487);
    const goal = travel * distance / Math.hypot(distance, rect.width * .72);
    const blend = 1 - Math.exp(-(lastTime ? now - lastTime : 16) / 110);
    const next = offset + (goal - offset) * blend;
    const settled = Math.abs(goal - next) < .025;
    offset = settled ? goal : next;
    paint(offset);
    canvas.toggleAttribute('data-looking', Math.abs(offset) > .05);
    lastTime = settled ? 0 : now;
    if (!settled) schedule();
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') { stop(); return; }
    if (event.clientX === pointerX) return;
    pointerX = event.clientX;
    schedule();
  }
  function activate(event: PointerEvent) {
    if (tracking || event.pointerType !== 'mouse' || reduced.matches || document.hidden) return;
    tracking = new AbortController();
    const active = { passive: true, signal: tracking.signal };
    window.addEventListener('pointermove', move, active);
    window.addEventListener('resize', schedule, active);
    window.addEventListener('scroll', schedule, active);
    window.addEventListener('blur', stop, active);
    document.addEventListener('pointerout', e => { if (!e.relatedTarget) stop(); }, active);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }, active);
    image.addEventListener('load', schedule, active);
    move(event);
  }

  image.addEventListener('pointerenter', activate, options);
  image.addEventListener('pointermove', activate, options);
  reduced.addEventListener('change', stop, options);
  return () => { lifetime.abort(); stop(); };
}
