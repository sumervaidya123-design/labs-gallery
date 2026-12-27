import { useEffect, useRef } from 'react';

// A single compound outline keeps the strokes equally thin at every depth.
function wordOutline() {
  const s = 'M88 34H71C70 21 60 15 45 15C29 15 21 22 21 32C21 58 90 39 90 81C90 103 72 116 46 116C19 116 2 102 1 79H18C20 94 30 101 47 101C63 101 73 94 73 83C73 56 4 76 4 33C4 13 21 0 46 0C70 0 86 12 88 34Z';
  const letters: [number, string][] = [
    [0, s],
    [99, 'M0 2H39C75 2 95 22 95 58S75 114 39 114H0ZM17 17V99H38C64 99 77 85 77 58S64 17 38 17Z'],
    [200, s],
    [299, 'M0 2H17V99H76V114H0Z'],
    [376, 'M0 114L42 2H63L105 114H87L77 86H28L18 114ZM33 71H72L52.5 17Z'],
    [488, 'M0 2H48C72 2 85 13 85 31Q85 49 69 55Q90 61 90 82C90 102 75 114 51 114H0ZM17 17V49H46C60 49 68 43 68 32S61 17 47 17ZM17 63V99H50C65 99 73 93 73 81S64 63 49 63Z'],
    [585, s],
  ];
  const path = new Path2D();
  for (const [x, d] of letters) path.addPath(new Path2D(d), new DOMMatrix().translate(x, 0));
  return path;
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));
function smooth(v: number) {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
}

export function FooterWordmark({ theme }: { theme: string }) {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const rail = track.current!;
    const surface = canvas.current!;
    const info = rail.closest('footer')!.querySelector<HTMLElement>('.footer-info')!;
    function moveFooter(offset: number) {
      info.style.setProperty('--footer-offset', offset + 'px');
    }
    const context = surface.getContext('2d');
    if (!context) return;
    const ctx = context;
    const path = wordOutline();
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const palette = getComputedStyle(surface);
    const paper = palette.backgroundColor;
    const ink = palette.color;
    let reverseStart = 0;
    let frame = 0, lastTime = 0, lastScroll = window.scrollY;
    let fold = 0, targetFold = 0, progress = -1;

    function draw(time: number) {
      frame = 0;
      const rect = rail.getBoundingClientRect();
      const w = surface.clientWidth, h = surface.clientHeight;
      if (!w || !h || rect.top >= innerHeight || rect.bottom <= 0) {
        moveFooter(0);
        progress = -1;
        fold = targetFold = 0;
        lastScroll = window.scrollY;
        return;
      }
      const density = Math.min(devicePixelRatio, 2);
      if (surface.width !== Math.round(w * density) || surface.height !== Math.round(h * density)) {
        surface.width = Math.round(w * density);
        surface.height = Math.round(h * density);
      }
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      const target = motion.matches ? 0 : clamp((innerHeight - rect.top) / rect.height);
      if (progress < 0) progress = target;
      if (delta < 0 && !targetFold) reverseStart = Math.max(progress, target);
      if (delta) targetFold = delta < 0 ? 1 : 0;
      const dt = Math.min(64, time - lastTime);
      lastTime = time;
      progress += (target - progress) * (1 - Math.exp(-dt / 68));
      fold += (targetFold - fold) * (1 - Math.exp(-dt / 145));
      if (Math.abs(target - progress) > .0002 || Math.abs(targetFold - fold) > .001) schedule();
      else { progress = target; fold = targetFold; }

      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w * .966 / 675, h * .78 / 116);
      const cap = scale * 116;
      const stroke = w < 600 ? .7 : 1;
      function stamp(y: number, size: number, strength = 1) {
        const k = scale * size;
        ctx.setTransform(density * k, 0, 0, density * k, density * (w / 2 - 337.5 * k), density * y);
        ctx.fillStyle = paper;
        ctx.strokeStyle = ink;
        ctx.lineWidth = stroke / k;
        ctx.fill(path, 'evenodd');
        ctx.globalAlpha = strength;
        ctx.stroke(path);
        ctx.globalAlpha = 1;
      }

      if (motion.matches) {
        moveFooter(0);
        stamp((h - cap) / 2, 1);
        return;
      }

      const entry = innerHeight / rect.height;
      const phase = 6 * clamp((progress - entry) / (1 - entry));
      const travelled = (reverseStart - progress) / Math.max(.001, reverseStart - entry);
      const collapse = fold * (.22 + .78 * smooth(travelled + .08));
      const base = Math.max(3, w * .009);
      const floor = Math.max(base, Math.min(h, progress * rect.height) - cap - base);

      // One continuous outline stack. Each contour follows the same three
      // inward and three outward beats with a slight delay along the depth.
      const sizes = [1, .75, .52, .32, .52, .75, 1];
      function widthAt(beat: number) {
        const index = Math.min(5, Math.floor(beat));
        const fraction = beat - index;
        const eased = .7 * smooth(fraction) + .3 * fraction;
        return sizes[index] + (sizes[index + 1] - sizes[index]) * eased;
      }
      const lead = widthAt(phase);
      const head = base + (floor - base) * (.22 * (1 - lead) + .08 * smooth(phase / 6));
      const top = head + (floor - head) * collapse;
      // Both sticky edges meet at the canvas origin. Only reveal the space
      // above the first stroke, independent of how far the page has scrolled.
      moveFooter(Math.max(0, top - base) * smooth(fold));
      const depth = Math.max(0, floor - top);
      const layers = Math.round(Math.min(w < 600 ? 52 : 88, h / 9));
      const trailOpacity = smooth(depth / 90);
      for (let i = layers; i >= 0; i--) {
        const t = i / layers;
        const delayed = widthAt(Math.max(0, phase - 1.5 * t));
        const size = 1 - (1 - delayed) * (1 - collapse);
        const y = top + depth * t ** 1.3;
        // Opaque faces occlude earlier lines. Only the strokes fade with depth.
        const strength = i === 0 ? 1 : (.06 + .64 * Math.exp(-2.7 * t)) * trailOpacity;
        if (strength > 0) stamp(y, size, strength);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(() => {
      info.style.setProperty('--info-height', info.getBoundingClientRect().height + 'px');
      schedule();
    });
    observer.observe(info);
    observer.observe(surface);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', schedule);
    schedule();
    return () => {
      info.style.removeProperty('--footer-offset');
      info.style.removeProperty('--info-height');
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [theme]);

  return <div ref={track} className="word-track" aria-hidden="true"><canvas ref={canvas} /></div>;
}

