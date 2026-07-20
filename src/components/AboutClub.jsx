import { useRef, useState, useEffect } from 'react';

/* ═══════════════════════════════════════════════════════════════════════════
   ABOUT — IDEA INCUBATOR MGIT
   ───────────────────────────────────────────────────────────────────────────
   Club intro text (3 glass cards) + vertical EVENT TREE that reveals items
   as you scroll. Each event row is: text-left / photo-right, connected by
   a central glowing spine with a pulsing node at each stop.
   No sticky, no framer-motion, no overflow hacks — pure scroll+IntersectionObserver.
   ═══════════════════════════════════════════════════════════════════════════ */

const BEATS = [
  {
    id: 'mission',
    num: '01',
    heading: 'Why We Exist',
    body: 'Idea Incubator MGIT was founded to bridge the gap between classroom learning and real-world innovation. We cultivate an entrepreneurial culture — through workshops, ideathons, and industry partnerships — so students leave with more than a degree: they leave with an edge.',
    accent: 'var(--peri)',
    tag: 'Vision',
  },
  {
    id: 'activities',
    num: '02',
    heading: 'What We Do',
    body: 'We run Ideathons, design-thinking sprints, Shark Tank MGIT pitch nights, e-sports tournaments, and "Synergy" — our bi-annual student magazine. Every activity is built around one idea: give students the room to build, fail fast, and ship something real.',
    accent: 'var(--mint)',
    tag: 'Activities',
  },
  {
    id: 'community',
    num: '03',
    heading: 'The Community',
    body: 'Over 200 students across all branches are part of Idea Incubator. The club operates under MGIT\'s Institution\'s Innovation Council (MoE recognised) and partners directly with E-Cell IIT Bombay — giving members access to one of India\'s premier startup networks.',
    accent: 'var(--violet)',
    tag: 'Community',
  },
];

const EVENTS = [
  {
    image: '/images/hack4sdg.png',
    title: 'Ideathon Hack4SDG',
    category: 'Hackathon',
    accent: '#7fd4f5',
    description: 'A 24-hour hackathon where teams built solutions for the UN Sustainable Development Goals. Over 40 teams competed with prototypes spanning ed-tech, agri-tech and clean energy.',
  },
  {
    image: '/images/bplan.png',
    title: 'B-Plan Pitch: Demo Day',
    category: 'Pitch Event',
    accent: '#a3b2ff',
    description: 'Our flagship investor-style demo day where shortlisted teams pitched business models to a panel of founders and faculty. The best 3 went on to represent MGIT at state-level competitions.',
  },
  {
    image: '/images/panel.png',
    title: 'Panel Discussion',
    category: 'Discussion',
    accent: '#bc7aff',
    description: 'An open conversation with founders and ecosystem enablers from Hyderabad\'s startup scene. Topics ranged from funding rounds to building in tier-2 cities — raw, unfiltered, and genuinely useful.',
  },
  {
    image: '/images/innovation.png',
    title: 'Innovation Workshop',
    category: 'Workshop',
    accent: '#ffd65c',
    description: 'A full-day design-thinking sprint led by industry practitioners. Students mapped problems, prototyped solutions, and stress-tested assumptions — all in one room, all in one day.',
  },
  {
    image: '/images/mentorship.png',
    title: 'Startup Mentorship',
    category: 'Mentorship',
    accent: '#7affcf',
    description: 'One-on-one sessions pairing club members with successful entrepreneurs. Mentors shared war stories, reviewed decks, and helped students sharpen clarity of thought.',
  },
  {
    image: '/images/achievement.png',
    title: 'Achievement Awards',
    category: 'Awards',
    accent: '#ff9a72',
    description: 'The annual night recognising outstanding innovations from Idea Incubator — honouring both the idea and the grind behind it.',
  },
];

/* ── viewport reveal hook ── */
function useRevealRef(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold, rootMargin: '0px 0px -60px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ── Single event row in the tree ── */
function EventRow({ event, index }) {
  const { ref, visible } = useRevealRef(0.15);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="et-row"
      data-visible={visible}
      data-even={isEven}
      style={{ '--accent': event.accent, '--delay': `${index * 60}ms` }}
    >
      {/* Text side */}
      <div className="et-text">
        <span className="et-category" style={{ color: event.accent, borderColor: `${event.accent}44` }}>
          {event.category}
        </span>
        <h3 className="et-title">{event.title}</h3>
        <p className="et-desc">{event.desc || event.description}</p>
      </div>

      {/* Central node + spine segment */}
      <div className="et-node-col">
        <div className="et-spine-top" />
        <div className="et-node" style={{ background: event.accent, boxShadow: `0 0 16px ${event.accent}88` }}>
          <span className="et-node-num font-mono">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="et-spine-bot" />
      </div>

      {/* Photo side */}
      <div className="et-photo">
        <div className="et-photo-inner">
          <img src={event.image} alt={event.title} loading="lazy" />
          <div className="et-photo-glow" style={{ background: event.accent }} />
        </div>
      </div>
    </div>
  );
}

/* ── Beat card (reveal once) ── */
function BeatCard({ beat, index }) {
  const { ref, visible } = useRevealRef(0.1);
  return (
    <div
      ref={ref}
      className="ab-beat-card"
      data-in={visible}
      style={{ '--beat-accent': beat.accent, transitionDelay: `${index * 80}ms` }}
    >
      <div className="ab-beat-top">
        <span className="ab-beat-num font-mono">{beat.num}</span>
        <span className="ab-beat-tag" style={{ color: beat.accent }}>{beat.tag}</span>
      </div>
      <div className="ab-beat-rule" style={{ background: beat.accent }} />
      <h2 className="ab-beat-heading">{beat.heading}</h2>
      <p className="ab-beat-body">{beat.body}</p>
    </div>
  );
}

export default function AboutClub() {
  return (
    <>
      {/* ══ SECTION 1 — intro beats ══ */}
      <section id="about" aria-label="About Idea Incubator MGIT" style={{ position: 'relative' }}>
        <div className="ab-inner">
          <div className="ab-page-header">
            <div className="ab-eyebrow-chip">Idea Incubator · MGIT</div>
            <h1 className="ab-title">
              About <span className="gradient-text">the Club</span>
            </h1>
            <p className="ab-subtitle">
              A student-run entrepreneurship body at Mahatma Gandhi Institute of Technology,
              building the next generation of Indian founders — one idea at a time.
            </p>
          </div>

          <div className="ab-beats-grid">
            {BEATS.map((beat, i) => (
              <BeatCard key={beat.id} beat={beat} index={i} />
            ))}
          </div>
        </div>
        <div className="ab-glow" aria-hidden="true" />
      </section>

      {/* ══ SECTION 2 — event tree ══ */}
      <section aria-label="Event highlights" className="et-section">
        <div className="et-header">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Event Highlights</div>
          <h2 className="et-header-title">
            The club in <span className="gradient-text">action</span>
          </h2>
          <p className="et-header-sub">
            Scroll down to explore every milestone — each event unfolds as you go.
          </p>
        </div>

        <div className="et-tree">
          {EVENTS.map((ev, i) => (
            <EventRow key={ev.title} event={ev} index={i} />
          ))}
        </div>
      </section>

      <style>{`
        /* ══ INTRO BEATS ══ */
        .ab-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: clamp(72px, 10vw, 128px) clamp(20px, 5vw, 72px) clamp(56px, 8vw, 96px);
        }
        .ab-page-header {
          max-width: 780px;
          margin-bottom: clamp(52px, 8vw, 96px);
        }
        .ab-eyebrow-chip {
          display: inline-block;
          background: rgba(163,178,255,0.1);
          border: 1px solid rgba(163,178,255,0.2);
          color: var(--peri);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 50px;
          margin-bottom: 20px;
          font-family: var(--font-mono);
        }
        .ab-title {
          font-family: var(--font-display);
          font-size: clamp(2.8rem, 7vw, 5rem);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1.05;
          margin: 0 0 24px;
        }
        .ab-subtitle {
          font-size: clamp(1rem, 1.8vw, 1.2rem);
          color: var(--text-2);
          line-height: 1.78;
          max-width: 620px;
        }
        .ab-beats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: clamp(18px, 2.5vw, 28px);
        }
        .ab-beat-card {
          border-radius: 20px;
          border: 1px solid var(--glass-brd);
          background: var(--glass-bg);
          backdrop-filter: blur(18px) saturate(140%);
          -webkit-backdrop-filter: blur(18px) saturate(140%);
          padding: clamp(24px, 3vw, 36px);
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.8s var(--ease-expo), transform 0.8s var(--ease-expo);
          transition-delay: var(--delay, 0ms);
        }
        .ab-beat-card[data-in='true'] { opacity: 1; transform: none; }
        .ab-beat-card:hover {
          border-color: color-mix(in srgb, var(--beat-accent) 30%, transparent);
          background: var(--glass-bg-strong);
        }
        .ab-beat-top {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 18px;
        }
        .ab-beat-num { font-size: 0.65rem; letter-spacing: 0.2em; color: var(--text-3); }
        .ab-beat-tag {
          font-size: 0.65rem; font-weight: 700; letter-spacing: 0.15em;
          text-transform: uppercase; font-family: var(--font-mono);
        }
        .ab-beat-rule {
          height: 2px; width: 36px; border-radius: 1px;
          margin-bottom: 18px; opacity: 0.8;
        }
        .ab-beat-heading {
          font-family: var(--font-display);
          font-size: clamp(1.35rem, 2.2vw, 1.8rem);
          font-weight: 700; letter-spacing: -0.03em;
          color: var(--text); margin: 0 0 12px; line-height: 1.2;
        }
        .ab-beat-body {
          font-size: 0.97rem; color: var(--text-2);
          line-height: 1.78; margin: 0;
        }
        .ab-glow {
          position: absolute; right: -150px; top: 40%;
          transform: translateY(-50%);
          width: 600px; height: 600px; border-radius: 50%;
          opacity: 0.05; pointer-events: none;
          background: radial-gradient(circle, var(--peri) 0%, transparent 70%);
        }

        /* ══ EVENT TREE ══ */
        .et-section {
          position: relative;
          padding-bottom: clamp(80px, 12vw, 140px);
        }
        .et-header {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 72px) clamp(52px, 8vw, 80px);
        }
        .et-header-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700; letter-spacing: -0.04em;
          margin: 0 0 14px;
        }
        .et-header-sub {
          font-size: 1rem; color: var(--text-2); line-height: 1.7;
        }

        /* Tree container — holds all rows */
        .et-tree {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 72px);
          position: relative;
        }

        /* The central vertical spine behind all rows */
        .et-tree::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          transform: translateX(-50%);
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(163,178,255,0.15) 8%,
            rgba(163,178,255,0.15) 92%,
            transparent 100%
          );
        }

        /* Each event row */
        .et-row {
          display: grid;
          grid-template-columns: 1fr 60px 1fr;
          gap: 0;
          align-items: center;
          min-height: 280px;
          padding: clamp(32px, 5vw, 56px) 0;
          opacity: 0;
          transition: opacity 0.75s ease, transform 0.75s ease;
          transition-delay: var(--delay, 0ms);
        }
        /* Even rows: text left, photo right (default) */
        .et-row[data-even='true'][data-visible='true'] { opacity: 1; transform: none; }
        .et-row[data-even='true'] { transform: translateX(-28px); }
        /* Odd rows: photo left, text right */
        .et-row[data-even='false'][data-visible='true'] { opacity: 1; transform: none; }
        .et-row[data-even='false'] { transform: translateX(28px); }

        /* Swap columns for odd rows */
        .et-row[data-even='false'] .et-text { order: 3; padding-left: clamp(24px, 4vw, 48px); padding-right: 0; }
        .et-row[data-even='false'] .et-node-col { order: 2; }
        .et-row[data-even='false'] .et-photo { order: 1; padding-right: clamp(24px, 4vw, 48px); padding-left: 0; }

        /* Text panel */
        .et-text {
          padding-right: clamp(24px, 4vw, 48px);
        }
        .et-category {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-family: var(--font-mono);
          border: 1px solid;
          padding: 4px 12px;
          border-radius: 50px;
          margin-bottom: 14px;
        }
        .et-title {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3vw, 2.4rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--text);
          margin: 0 0 12px;
          line-height: 1.15;
        }
        .et-desc {
          font-size: 0.97rem;
          color: var(--text-2);
          line-height: 1.75;
          margin: 0;
          max-width: 44ch;
        }

        /* Central node column */
        .et-node-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          position: relative;
          z-index: 1;
        }
        .et-spine-top, .et-spine-bot {
          flex: 1;
          width: 2px;
          background: linear-gradient(to bottom, rgba(163,178,255,0.1), rgba(163,178,255,0.1));
        }
        .et-node {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(255,255,255,0.1);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .et-row[data-visible='true'] .et-node {
          transform: scale(1.1);
        }
        .et-node-num {
          font-size: 0.55rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(5,7,13,0.85);
        }

        /* Photo panel */
        .et-photo {
          padding-left: clamp(24px, 4vw, 48px);
        }
        .et-photo-inner {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 4/3;
          box-shadow: 0 20px 52px -12px rgba(0,0,0,0.7);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .et-photo-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .et-row[data-visible='true'] .et-photo-inner img {
          transform: scale(1.03);
        }
        .et-photo-glow {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.5s ease;
          mix-blend-mode: overlay;
          border-radius: inherit;
          pointer-events: none;
        }
        .et-row[data-visible='true'] .et-photo-glow { opacity: 0.15; }

        /* Mobile: stack vertically */
        @media (max-width: 720px) {
          .et-tree::before { display: none; }
          .et-row {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto;
            gap: 20px;
            min-height: auto;
          }
          .et-row[data-even='false'] .et-text,
          .et-row[data-even='false'] .et-photo {
            order: unset; padding: 0;
          }
          .et-row[data-even='false'] .et-node-col { order: unset; }
          .et-text { padding: 0; }
          .et-photo { padding: 0; }
          .et-node-col { display: none; }
          .et-row[data-even='true'] { transform: translateY(20px); }
          .et-row[data-even='false'] { transform: translateY(20px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ab-beat-card, .et-row { opacity: 1; transform: none; transition: none; }
        }
      `}</style>
    </>
  );
}
