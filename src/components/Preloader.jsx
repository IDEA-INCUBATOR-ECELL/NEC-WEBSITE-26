import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { IdeaIncubatorLogo } from './BrandLogo';
import { EVENT } from '../data/site';
import { useVersion } from '../version';

const ShardSphere = lazy(() => import('./ShardSphere'));

/* ═══════════════════════════════════════════════════════════════════════════
   PRELOADER
   The shard sphere lives here and only here. It dismantles and remantles on
   a decaying oscillation as the bar fills, settling into a whole sphere right
   as the site is ready — so "loading" reads as the thing assembling itself.
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const sphereProgress = useRef(1); // 1 = fully dismantled
  const { version } = useVersion();

  useEffect(() => {
    const cycles = version === 'v2'; // v2 kept its original single assemble
    const DURATION = cycles ? 2200 : 3000;
    const start = performance.now();
    let frame = 0;

    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic

      setProgress(Math.round(eased * 100));

      if (cycles) {
        sphereProgress.current = 1 - eased; // dismantled → assembled, once
      } else {
        // Two dismantle/remantle swings, damped so it lands assembled at t = 1.
        // cos() peaks at 1 (apart) and troughs at 0 (whole); (1 - t)^1.35
        // bleeds the amplitude away so the final state is a settled sphere.
        const swing = 0.5 + 0.5 * Math.cos(t * Math.PI * 4);
        sphereProgress.current = Math.pow(1 - t, 1.35) * swing;
      }

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        sphereProgress.current = 0;
        setLeaving(true);
        setTimeout(onComplete, 620);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete, version]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${EVENT.name}, ${progress} percent`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        background: 'var(--ink)',
        opacity: leaving ? 0 : 1,
        transform: leaving ? 'scale(1.04)' : 'none',
        transition: 'opacity 0.6s var(--ease-expo), transform 0.6s var(--ease-expo)',
      }}
    >
      {/* Assembling sphere */}
      <div style={{ width: 'min(360px, 66vw)', aspectRatio: '1', position: 'relative' }}>
        <Suspense fallback={null}>
          <ShardSphere progressRef={sphereProgress} dpr={[1, 1.5]} />
        </Suspense>
      </div>

      {/* Brand + progress */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IdeaIncubatorLogo size={30} />
          <span
            style={{
              fontFamily: 'Sora, sans-serif',
              fontSize: '0.95rem',
              fontWeight: 600,
              letterSpacing: '-0.02em',
            }}
          >
            {EVENT.name}
          </span>
        </div>

        <div
          style={{
            width: 'min(260px, 62vw)',
            height: 3,
            borderRadius: 'var(--r-pill)',
            background: 'rgba(255,255,255,0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              borderRadius: 'var(--r-pill)',
              background: 'linear-gradient(90deg, var(--peri), var(--mint), var(--violet))',
              transition: 'width 0.12s linear',
            }}
          />
        </div>

        <div className="eyebrow" style={{ fontSize: '0.6rem' }}>
          {String(progress).padStart(3, '0')}% · {EVENT.venue}
        </div>
      </div>
    </div>
  );
}
