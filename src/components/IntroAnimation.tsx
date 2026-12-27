import { useEffect, useState } from 'react';

interface IntroAnimationProps {
  onComplete: () => void;
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<'logo' | 'gallery' | 'reveal' | 'done'>('logo');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setPhase('gallery'), 1800);
    const t2 = window.setTimeout(() => setPhase('reveal'), 3450);
    const t3 = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase('done');
      onComplete();
    }, 4550);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div className={`intro-overlay phase-${phase}`} aria-label="sdslabs intro animation">
      {/* Beat 1: SDSLabs Logo Lockup Unveiled by the Coral-Red Bar */}
      <div className="intro-stage intro-stage-logo">
        <div className="intro-logo-lockup">
          <div className="intro-logo-mask">
            <img
              src="./sdslabs-logo.png"
              alt="sdslabs"
              className="intro-logo-img"
            />
          </div>
          <div className="intro-sweep-bar" aria-hidden="true" />
        </div>
      </div>

      {/* Beat 2: Three Non-Grain Stickers + Centered "gallery" */}
      <div className="intro-stage intro-stage-gallery" aria-hidden={phase === 'logo'}>
        <div className="intro-gallery-scene">
          <img
            src="./sticker-bot.png"
            alt=""
            aria-hidden="true"
            className="intro-sticker intro-sticker-1"
          />
          <img
            src="./sticker-carousel.png"
            alt=""
            aria-hidden="true"
            className="intro-sticker intro-sticker-2"
          />
          <img
            src="./sticker-upload.png"
            alt=""
            aria-hidden="true"
            className="intro-sticker intro-sticker-3"
          />
          <span className="intro-gallery-word">
            gallery<span className="geo-block" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}
