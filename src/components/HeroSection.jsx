import { useEffect, useRef, Suspense, lazy } from 'react';
import { EVENT } from '../data/site';
import { IdeaIncubatorLogo, IconArrow } from './BrandLogo';
import { useVersion } from '../version';

const ShardSphere = lazy(() => import('./ShardSphere'));
const VoxelLogo = lazy(() => import('./VoxelLogo'));

/* ═══════════════════════════════════════════════════════════════════════════
   HERO
   ───────────────────────────────────────────────────────────────────────────
   The event is the headline — "NEC 2026 Challenge" — not the club.
   Club names, the host and the collaboration live in the credit rail along
   the bottom edge, which is where a presenting credit belongs.

   Scroll drives `progressRef`. In v3 that dismantles the 3D voxel Idea
   Incubator logo as the hero leaves the viewport (and reassembles it on the
   way back up); in v2 it drives the shard sphere instead.
   ═══════════════════════════════════════════════════════════════════════════ */

export default function HeroSection() {
  const progressRef = useRef(0);
  const sectionRef = useRef(null);
  const { version } = useVersion();

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const h = el.offsetHeight || window.innerHeight;
      // 0 while pinned at the top → 1 once the hero has fully scrolled away
      progressRef.current = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 'clamp(120px, 16vh, 170px) clamp(20px, 6vw, 80px) clamp(120px, 15vh, 150px)',
        overflow: 'hidden',
      }}
    >
      {/* ── 3D mark, full-bleed behind the headline ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.95,
        }}
      >
        <Suspense fallback={null}>
          {version === 'v2' ? (
            <ShardSphere progressRef={progressRef} />
          ) : (
            <VoxelLogo progressRef={progressRef} />
          )}
        </Suspense>
      </div>

      {/* Scrim keeps the headline readable over the sphere */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background:
            'radial-gradient(46% 34% at 50% 46%, rgba(5,7,13,0.82), rgba(5,7,13,0.34) 62%, transparent 78%)',
        }}
      />

      {/* ── Headline block ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: 940,
          margin: '0 auto',
        }}
      >
        <div
          className="chip"
          style={{
            marginBottom: 26,
            animation: 'float-y 6s ease-in-out infinite',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--mint)',
              boxShadow: '0 0 10px var(--mint)',
              animation: 'soft-pulse 2.4s ease-in-out infinite',
            }}
          />
          {EVENT.venue}
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.9rem, 10vw, 7.2rem)',
            fontWeight: 700,
            letterSpacing: '-0.045em',
            lineHeight: 0.94,
          }}
        >
          NEC <span className="gradient-text">2026</span>
          <br />
          Challenge
        </h1>

        <p
          style={{
            margin: '30px auto 0',
            maxWidth: 620,
            fontSize: 'clamp(1rem, 1.7vw, 1.14rem)',
            color: 'var(--text-2)',
            lineHeight: 1.72,
          }}
        >
          The National Entrepreneurship Challenge — Asia&rsquo;s largest business model
          competition. Twenty-five from MGIT are going to Powai.
        </p>

        <div
          style={{
            display: 'flex',
            gap: 13,
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: 38,
          }}
        >
          <a href="#delegation" className="btn btn-primary">
            Meet the 25 <IconArrow />
          </a>
          <a href="#about" className="btn btn-ghost">
            About the challenge
          </a>
        </div>
      </div>

      {/* ── Credit rail: club, host and collaboration, properly placed ── */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2,
          padding: '0 clamp(20px, 6vw, 80px) clamp(22px, 3.5vw, 34px)',
        }}
      >
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <hr className="hairline" style={{ marginBottom: 18 }} />

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px 28px',
            }}
          >
            {/* Presented by */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <IdeaIncubatorLogo size={34} />
              <div>
                <div className="eyebrow" style={{ fontSize: '0.6rem' }}>
                  Presented by
                </div>
                <div
                  style={{
                    fontFamily: 'Sora, sans-serif',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    marginTop: 2,
                  }}
                >
                  Idea Incubator · MGIT
                </div>
              </div>
            </div>

            {/* In collaboration with */}
            <div>
              <div className="eyebrow" style={{ fontSize: '0.6rem' }}>
                In collaboration with
              </div>
              <div
                style={{
                  fontFamily: 'Sora, sans-serif',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  marginTop: 2,
                }}
              >
                {EVENT.host}
              </div>
            </div>

            {/* Under */}
            <div>
              <div className="eyebrow" style={{ fontSize: '0.6rem' }}>
                Under
              </div>
              <div
                style={{
                  fontFamily: 'Sora, sans-serif',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  marginTop: 2,
                }}
              >
                Institution&rsquo;s Innovation Council
              </div>
            </div>

            {/* Scroll cue */}
            <div
              className="eyebrow hero-scroll-cue"
              style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '0.6rem' }}
            >
              Scroll
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: 1,
                  height: 20,
                  background: 'linear-gradient(180deg, var(--mint), transparent)',
                  animation: 'float-y 2.2s ease-in-out infinite',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .hero-scroll-cue { display: none !important; }
        }
      `}</style>
    </section>
  );
}
