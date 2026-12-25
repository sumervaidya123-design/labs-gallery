import { CSSProperties, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface CarouselProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

/* =========================================================
   DUAL INFINITE MARQUEE RIBBON (NO HEADER / NO LABELS)
   ========================================================= */
export function MarqueeSection({ projects, onSelectProject }: CarouselProps) {
  const rowA = projects.slice(0, 8);
  const rowB = projects.slice(8, 16);

  return (
    <section className="marquee-top-section" aria-label="project marquee">
      <div className="marquee-shell">
        <div className="marquee-track marquee-left">
          {[...rowA, ...rowA].map((p, i) => (
            <button
              key={`a-${p.id}-${i}`}
              type="button"
              className="marquee-card"
              onClick={() => onSelectProject(p)}
            >
              <div className="marquee-screen">
                <ProjectMedia src={p.image} alt={p.name} />
              </div>
              <div className="marquee-info">
                <span className="marquee-name">
                  {p.name}
                  <span className="geo-block" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="marquee-track marquee-right">
          {[...rowB, ...rowB].map((p, i) => (
            <button
              key={`b-${p.id}-${i}`}
              type="button"
              className="marquee-card"
              onClick={() => onSelectProject(p)}
            >
              <div className="marquee-screen">
                <ProjectMedia src={p.image} alt={p.name} />
              </div>
              <div className="marquee-info">
                <span className="marquee-name">
                  {p.name}
                  <span className="geo-block" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   3D PERSPECTIVE COVERFLOW (MID-GALLERY BREAK)
   ========================================================= */
export function CoverflowSection({ projects, onSelectProject }: CarouselProps) {
  const items = projects.slice(0, 7);
  const [active, setActive] = useState(3);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);

  return (
    <section className="coverflow-break-section" aria-label="project spotlight">
      <img
        src="/sticker-carousel.png"
        alt=""
        aria-hidden="true"
        className="sticker sticker-coverflow"
      />
      <div
        className="coverflow-stage"
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (dx > 38) prev();
          else if (dx < -38) next();
          setTouchStartX(null);
        }}
      >
        {items.map((p, i) => {
          let offset = i - active;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;

          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const hidden = abs > 2;

          const style: CSSProperties = {
            transform: `translateX(${offset * 230}px) translateZ(${isCenter ? 60 : -abs * 110}px) rotateY(${offset * -28}deg) scale(${isCenter ? 1.05 : Math.max(0.76, 1 - abs * 0.13)})`,
            opacity: hidden ? 0 : 1,
            zIndex: 20 - abs,
            pointerEvents: hidden ? 'none' : 'auto',
          };

          return (
            <article
              key={p.id}
              className={`coverflow-card ${isCenter ? 'is-center' : `is-side depth-${abs}`}`}
              style={style}
              onClick={() => (isCenter ? onSelectProject(p) : setActive(i))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  isCenter ? onSelectProject(p) : setActive(i);
                }
              }}
            >
              <div className="coverflow-screen">
                <ProjectMedia src={p.image} alt={p.name} />
              </div>
              <div className="coverflow-body">
                <div className="card-title-row">
                  <h3 className="card-title">
                    {p.name}
                    <span className="geo-block" />
                  </h3>
                  <ArrowUpRight size={16} className="card-arrow" />
                </div>
                <div className="card-tagline-collapse">
                  <p className="card-tagline">{p.tagline}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="coverflow-dots">
        <button
          type="button"
          className="icon-circle-btn"
          onClick={prev}
          aria-label="previous slide"
        >
          <ArrowLeft size={15} />
        </button>

        {items.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={`coverflow-dot ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`go to ${p.name}`}
          />
        ))}

        <button
          type="button"
          className="icon-circle-btn"
          onClick={next}
          aria-label="next slide"
        >
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}
