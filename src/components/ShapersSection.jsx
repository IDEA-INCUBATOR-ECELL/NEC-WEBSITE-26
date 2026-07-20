import { SHAPERS } from '../data/site';
import { useReveal } from './useReveal';

/* ═══════════════════════════════════════════════════════════════════════════
   THE SHAPERS
   Varun, Nivas, Vaishnavi and Balaji — deliberately separated from the 25
   delegates and placed last, as the people who built the club and ran the
   NEC 2026 campaign rather than as part of the selected cohort.
   ═══════════════════════════════════════════════════════════════════════════ */

export default function ShapersSection() {
  const revealRef = useReveal(80);

  return (
    <section
      id="shapers"
      ref={revealRef}
      style={{
        position: 'relative',
        padding: 'clamp(80px, 11vw, 150px) clamp(20px, 6vw, 80px)',
      }}
    >
      {/* Soft radial lift so this closing section feels like a destination */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(70% 55% at 50% 0%, rgba(163,178,255,0.09), transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 1240, margin: '0 auto' }}>
        {/* ── Header ── */}
        <div style={{ maxWidth: 700, marginBottom: 'clamp(40px, 6vw, 68px)' }}>
          <div className="eyebrow reveal" data-reveal-index="0">
            The Shapers
          </div>

          <h2
            className="reveal"
            data-reveal-index="1"
            style={{ marginTop: 16, fontSize: 'clamp(2.1rem, 5.4vw, 3.7rem)', fontWeight: 600 }}
          >
            Who <span className="gradient-text">built this</span>
          </h2>

          <p
            className="reveal"
            data-reveal-index="2"
            style={{ marginTop: 22, fontSize: '1.02rem', color: 'var(--text-2)', lineHeight: 1.75 }}
          >
            Before there was a delegation, there was a club to run and a campaign to make
            happen. These four hold Idea Incubator together and drove NEC 2026 at MGIT.
          </p>
        </div>

        {/* ── Cards ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(268px, 1fr))',
            gap: 'clamp(18px, 2.2vw, 26px)',
          }}
        >
          {SHAPERS.map((s, i) => (
            <article
              key={s.id}
              className="person-card reveal"
              data-reveal-index={i}
              style={{ '--accent': s.accent }}
            >
              <div className="monogram" aria-hidden="true">
                {s.initials}
              </div>

              <div>
                <h3 style={{ fontSize: '1.42rem', fontWeight: 600, lineHeight: 1.2 }}>
                  {s.name}
                </h3>
                <div
                  style={{
                    marginTop: 9,
                    fontSize: '0.83rem',
                    color: s.accent,
                    lineHeight: 1.5,
                  }}
                >
                  {s.role}
                </div>
              </div>

              <hr className="hairline" />

              <p style={{ color: 'var(--text-2)', fontSize: '0.92rem', lineHeight: 1.75 }}>
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
