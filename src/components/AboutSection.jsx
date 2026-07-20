import { ABOUT_CARDS } from '../data/site';
import { useReveal } from './useReveal';

/* ═══════════════════════════════════════════════════════════════════════════
   THE CHALLENGE
   Three glass cards explaining the event, the delegation and the
   collaboration — replacing the auto-cycling carousel, which hid two thirds
   of its content behind a timer nobody controlled.
   ═══════════════════════════════════════════════════════════════════════════ */

export default function AboutSection() {
  const revealRef = useReveal(90);

  return (
    <section
      id="about"
      ref={revealRef}
      style={{
        position: 'relative',
        padding: 'clamp(80px, 11vw, 150px) clamp(20px, 6vw, 80px)',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        {/* ── Header ── */}
        <div style={{ maxWidth: 700, marginBottom: 'clamp(40px, 6vw, 68px)' }}>
          <div className="eyebrow reveal" data-reveal-index="0">
            The Challenge
          </div>

          <h2
            className="reveal"
            data-reveal-index="1"
            style={{ marginTop: 16, fontSize: 'clamp(2.1rem, 5.4vw, 3.7rem)', fontWeight: 600 }}
          >
            What <span className="gradient-text">NEC</span> actually is
          </h2>

          <p
            className="reveal"
            data-reveal-index="2"
            style={{ marginTop: 22, fontSize: '1.02rem', color: 'var(--text-2)', lineHeight: 1.75 }}
          >
            Three things worth knowing before you scroll: the event, who we&rsquo;re sending,
            and how MGIT and IIT Bombay are working together on it.
          </p>
        </div>

        {/* ── Cards ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(18px, 2.4vw, 28px)',
          }}
        >
          {ABOUT_CARDS.map((card, i) => (
            <article
              key={card.id}
              className="person-card reveal"
              data-reveal-index={i}
              style={{ '--accent': card.accent }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.63rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: card.accent,
                  }}
                >
                  {card.kicker}
                </span>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div
                    style={{
                      fontFamily: 'Sora, sans-serif',
                      fontSize: '1.72rem',
                      fontWeight: 600,
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                      color: card.accent,
                    }}
                  >
                    {card.stat.value}
                  </div>
                  <div className="eyebrow" style={{ fontSize: '0.56rem', marginTop: 4 }}>
                    {card.stat.label}
                  </div>
                </div>
              </div>

              <h3 style={{ fontSize: '1.34rem', fontWeight: 600, lineHeight: 1.28 }}>
                {card.title}
              </h3>

              <hr className="hairline" />

              <p style={{ color: 'var(--text-2)', fontSize: '0.95rem', lineHeight: 1.78 }}>
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
