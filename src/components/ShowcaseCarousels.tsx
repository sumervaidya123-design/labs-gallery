import { useLayoutEffect, useRef, useState } from 'react';
import type { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';
import '../styles/opening.css';

interface StripProps {
  projects: Project[];
  paused: boolean;
  onSelectProject: (project: Project) => void;
}

const AUTO_SPEED = 20 / 1000; // CSS pixels per millisecond

export function ProjectStrip({ projects, onSelectProject, paused }: StripProps) {
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cycleWidth = useRef(0);
  const [active, setActive] = useState<number | null>(null);
  const count = projects.length;

  useLayoutEffect(() => {
    const row = rail.current!;
    const slides = track.current!;
    if (!count) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let cycle = cycleWidth.current;
    let visible = false;
    let hovered = matchMedia('(hover: hover)').matches && row.matches(':hover');
    let touching = false;
    let resumeAt = 0;
    let speed = 0;
    let frame = 0;
    let last = 0;
    let previousX: number | null = null;
    let fraction = 0;

    // The outer copies provide space to scroll in either direction.
    function measure() {
      const position = cycle ? row.scrollLeft / cycle : 1;
      const gap = parseFloat(getComputedStyle(slides).columnGap);
      cycle = (slides.getBoundingClientRect().width + gap) / 3;
      cycleWidth.current = cycle;
      row.scrollLeft = cycle * position;
    }
    function keyboardFocused() {
      return row.contains(document.activeElement) && document.activeElement?.matches(':focus-visible');
    }
    function wrap() {
      if (!cycle || keyboardFocused()) return;
      const left = row.scrollLeft;
      if (left >= cycle * .5 && left < cycle * 1.5) return;
      const target = left < cycle * .5 ? left + cycle : left - cycle;
      row.scrollLeft = target;
      fraction += target - row.scrollLeft;
    }
    function pan(time: number) {
      frame = 0;
      if (!visible || reduced.matches || document.hidden) return;
      const velocity = hovered ? speed : AUTO_SPEED;
      if (touching || !velocity || keyboardFocused()) return;
      frame = requestAnimationFrame(pan);
      const elapsed = Math.max(0, Math.min(time - last, 32));
      last = time;
      if (time < resumeAt) return;

      // Keep subpixel travel smooth even when native scroll positions round.
      fraction += velocity * elapsed;
      if (Math.abs(fraction) >= 1) {
        const before = row.scrollLeft;
        row.scrollLeft += fraction;
        fraction -= row.scrollLeft - before;
      }
      slides.style.translate = -fraction + 'px';
    }
    function start() {
      if (!frame && !paused && !reduced.matches && visible) {
        last = performance.now();
        frame = requestAnimationFrame(pan);
      }
    }
    function steer(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      if (event.buttons || reduced.matches) return stop();
      const card = slides.firstElementChild as HTMLElement | null;
      if (!card) return stop();
      const { left, width } = row.getBoundingClientRect();
      const x = event.clientX - left;
      const zone = Math.min(width * .28, card.offsetWidth * 1.15);
      const distance = Math.min(x, width - x);
      if (distance >= zone) return stop();
      const direction = x < width / 2 ? -1 : 1;
      const movement = previousX === null ? null : (x - previousX) * direction;
      // Moving inward brakes immediately. Vertical motion must not restart it.
      if (movement !== null && movement < 0) {
        stop();
        previousX = x;
        return;
      }
      if (!speed && movement !== null && movement < 3) return;
      previousX = x;
      const depth = Math.max(0, 1 - distance / zone);
      speed = direction * (.025 + .235 * depth ** 2);
      start();
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousX = null;
      speed = 0;
    }
    function leave(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      hovered = false;
      stop();
      start();
    }
    function hold(event: PointerEvent) {
      touching = event.pointerType !== 'mouse';
      stop();
    }
    function release() {
      if (!touching) return;
      touching = false;
      resumeAt = performance.now() + 1600;
      start();
    }
    function onScroll() {
      wrap();
      if (performance.now() < resumeAt) resumeAt = performance.now() + 1600;
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(slides);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    observer.observe(row);
    row.addEventListener('pointerenter', steer);
    row.addEventListener('pointermove', steer);
    row.addEventListener('pointerdown', hold);
    row.addEventListener('pointerleave', leave);
    row.addEventListener('pointerup', release);
    row.addEventListener('pointercancel', release);
    row.addEventListener('scroll', onScroll);
    row.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', start);
    reduced.addEventListener('change', start);
    return () => {
      stop();
      resize.disconnect();
      observer.disconnect();
      slides.style.translate = '';
      row.removeEventListener('pointerenter', steer);
      row.removeEventListener('pointermove', steer);
      row.removeEventListener('pointerdown', hold);
      row.removeEventListener('pointerleave', leave);
      row.removeEventListener('pointerup', release);
      row.removeEventListener('pointercancel', release);
      row.removeEventListener('scroll', onScroll);
      row.removeEventListener('focusout', start);
      document.removeEventListener('visibilitychange', start);
      reduced.removeEventListener('change', start);
    };
  }, [count, paused]);

  return (
    <section className="showcase" aria-label="Explore projects">
      <div className="strip" ref={rail} onPointerLeave={() => setActive(null)}>
        <div className="strip-track" ref={track}>
          {[0, 1, 2].map(copy => projects.map((p, i) => {
            // Keep the same neighbours enlarged across the last/first boundary.
            const distance = i - (active ?? 0);
            const delta = active === null ? Infinity : distance - count * Math.round(distance / count);
            // Reserve the extra half-widths on either side of the enlarged covers.
            const near = Math.abs(delta) === 1;
            const scale = delta === 0 ? 1.6 : near ? 1.2 : 1;
            const offset = active === null ? 0 : Math.sign(delta) * (near ? 40 : 50);
            return (
              <button key={copy + '-' + p.id} type="button" className="strip-card"
                aria-hidden={copy !== 1} tabIndex={copy === 1 ? 0 : -1}
                aria-label={'View ' + p.name}
                style={{ transform: 'translateX(' + offset + '%) scale(' + scale + ')' }}
                onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i); }}
                onFocus={e => {
                  if (e.currentTarget.matches(':focus-visible')) {
                    setActive(i);
                    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' });
                  }
                }}
                onBlur={() => setActive(null)}
                onClick={() => { setActive(null); onSelectProject(p); }}>
                <ProjectMedia src={p.image} alt={p.name} />
              </button>
            );
          }))}
        </div>
      </div>
      <div className="strip-footer">
        {projects.map((project, index) => (
          <div key={project.id} className="strip-caption" aria-hidden={index !== active}>
            <strong>{project.name}</strong>
            <span>{project.tagline}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
