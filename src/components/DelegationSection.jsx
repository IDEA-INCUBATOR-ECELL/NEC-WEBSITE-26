import { DEPARTMENTS, DELEGATES } from '../data/site';
import { useReveal } from './useReveal';
import { IconArrow } from './BrandLogo';

/* ═══════════════════════════════════════════════════════════════════════════
   DELEGATION — teaser only.
   The roster itself lives on its own page at /winners.html; this section just
   sets it up and hands off with a real navigation rather than an anchor jump.
   ═══════════════════════════════════════════════════════════════════════════ */

const STATS = [
  { value: String(DELEGATES.length), label: 'Winners' },
  { value: String(DEPARTMENTS.length), label: 'Teams' },
  { value: '2026', label: 'Edition' },
];

export default function DelegationSection() {
  const revealRef = useReveal(80);

  return (
    <section
      id="delegation"
      ref={revealRef}
      style={{
        position: 'relative',
        padding: 'clamp(80px, 11vw, 150px) clamp(20px, 6vw, 80px)',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div
          className="glass glass-sheen reveal"
          data-reveal-index="0"
          style={{
            borderRadius: 'var(--r-2xl)',
            padding: 'clamp(30px, 5vw, 62px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(28px, 4vw, 56px)',
            alignItems: 'center',
          }}
        >
          {/* Copy */}
          <div>
            <div className="eyebrow">The Delegation</div>

            <h2
              style={{
                marginTop: 16,
                fontSize: 'clamp(2rem, 4.6vw, 3.2rem)',
                fontWeight: 600,
              }}
            >
              Meet the <span className="gradient-text">{DELEGATES.length} winners</span>
            </h2>

            <p
              style={{
                marginTop: 20,
                maxWidth: 460,
                fontSize: '1rem',
                color: 'var(--text-2)',
                lineHeight: 1.75,
              }}
            >
              Selected from the Idea Incubator cohort at MGIT and split across the club&rsquo;s
              seven teams. They get their own page — an interactive field of glass cubes,
              one per team.
            </p>

            <a
              href="/winners.html"
              className="btn btn-primary"
              style={{ marginTop: 30 }}
            >
              View the winners <IconArrow />
            </a>
          </div>

          {/* Stats + team emoji */}
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(20px, 4vw, 44px)' }}>
              {STATS.map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: 'Sora, sans-serif',
                      fontSize: 'clamp(1.9rem, 4vw, 2.7rem)',
                      fontWeight: 600,
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}
                    className="gradient-text"
                  >
                    {s.value}
                  </div>
                  <div className="eyebrow" style={{ fontSize: '0.58rem', marginTop: 6 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <hr className="hairline" style={{ margin: '28px 0' }} />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {DEPARTMENTS.map((d) => (
                <span key={d.id} className="chip" title={d.title}>
                  <span aria-hidden="true">{d.emoji}</span>
                  {d.title.split(' & ')[0]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
