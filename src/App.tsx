import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Scene from './components/Scene'

// ── Fade-in on scroll helper ─────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}) {
  const offsets: Record<string, { x?: number; y?: number }> = {
    up: { y: 40 },
    left: { x: -40 },
    right: { x: 40 },
    none: {},
  }
  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ── Animated counter ─────────────────────────────────────────────────────────
function AnimatedNumber({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0
          const step = end / 60
          const timer = setInterval(() => {
            start += step
            if (start >= end) { clearInterval(timer); setVal(end) } else { setVal(Math.floor(start)) }
          }, 16)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end])
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

// ── Terminal lines data ───────────────────────────────────────────────────────
const TERMINAL_LINES = [
  { time: '07:42:01', tag: 'INFO', type: 'tag-info',  msg: 'Threat intelligence feed synchronized — 14,289 new IOCs ingested' },
  { time: '07:42:03', tag: 'WARN', type: 'tag-warn',  msg: 'Anomalous lateral movement detected — endpoint: WIN-SRV-042' },
  { time: '07:42:05', tag: 'OK  ', type: 'tag-ok',    msg: 'Cortex XDR policy updated — blocking rule applied automatically' },
  { time: '07:42:07', tag: 'ALRT', type: 'tag-alert', msg: 'Ransomware signature matched — process tree terminated in 0.4s' },
  { time: '07:42:09', tag: 'INFO', type: 'tag-info',  msg: 'SOC analyst notified — case #BD-20847 opened with full context' },
  { time: '07:42:12', tag: 'OK  ', type: 'tag-ok',    msg: 'Incident contained — MTTR: 4 minutes 22 seconds' },
]

// ── Architecture cards data ───────────────────────────────────────────────────
const ARCH_CARDS = [
  {
    num: '01',
    icon: (
      <svg viewBox="0 0 24 24">
        <polygon points="12,2 22,8 22,16 12,22 2,16 2,8" />
        <circle cx="12" cy="12" r="3" />
        <line x1="12" y1="9" x2="12" y2="2" />
        <line x1="15" y1="10.5" x2="22" y2="8" />
      </svg>
    ),
    title: 'Cortex XDR Integration',
    desc: "Native integration with Palo Alto Networks' Cortex XDR delivers unified endpoint, network, and cloud telemetry into a single intelligence plane.",
    tag: 'Detection Layer',
  },
  {
    num: '02',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Modular Architecture Layers',
    desc: 'Abstract, translucent architecture layers enable seamless orchestration between Binary Defense SOC analysts and automated Cortex playbooks.',
    tag: 'Orchestration',
  },
  {
    num: '03',
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: 'Rapid Threat Response',
    desc: 'Co-managed MXDR with sub-5-minute MTTR. Automated containment fuses with human SOC intuition for decisive, proactive action.',
    tag: 'Response',
  },
  {
    num: '04',
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Data Pulse Intelligence',
    desc: 'Continuous telemetry streams across firewall, CASB, and SIEM surfaces, normalized and enriched by machine learning in real time.',
    tag: 'Intelligence',
  },
  {
    num: '05',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Zero Trust Enforcement',
    desc: 'Identity-centric policy enforcement across all surfaces, continuously verified. No implicit trust — every transaction authorized.',
    tag: 'Zero Trust',
  },
  {
    num: '06',
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
    title: 'Connected Ecosystem',
    desc: 'Strategic partnership means integrated tooling, shared threat intelligence, and aligned roadmaps — a truly proactive security ecosystem.',
    tag: 'Partnership',
  },
]

// ── Pipeline steps ───────────────────────────────────────────────────────────
const PIPELINE = [
  { label: 'Step 01', title: 'Signal Ingest', desc: 'Cortex XDR ingests billions of events/day across endpoints, cloud, and network.', active: true },
  { label: 'Step 02', title: 'ML Correlation', desc: 'Behavioral analytics identify anomalous patterns with sub-second precision.', active: true },
  { label: 'Step 03', title: 'SOC Triage', desc: 'Binary Defense analysts enrich and validate findings with global threat context.', active: true },
  { label: 'Step 04', title: 'Auto-Contain', desc: 'Approved playbooks isolate threats instantly — before damage can spread.', active: false },
  { label: 'Step 05', title: 'Remediate & Harden', desc: 'Post-incident forensics drive hardening recommendations and policy updates.', active: false },
]

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const { scrollYProgress } = useScroll()
  const navBg = useTransform(scrollYProgress, [0, 0.05], ['rgba(5,6,8,0)', 'rgba(5,6,8,0.95)'])

  return (
    <div className="app">
      {/* 3D Canvas — fixed full-screen background */}
      <div className="canvas-container" style={{ pointerEvents: 'none' }}>
        <Scene />
      </div>

      {/* ── NAV ── */}
      <motion.nav className="nav" style={{ background: navBg }}>
        <div className="nav-logo">
          <span className="nav-logo-badge">Strategic Partnership</span>
          <span className="nav-logo-text">Binary Defense × Palo Alto Networks</span>
        </div>
        <ul className="nav-links">
          <li><a href="#architecture">Architecture</a></li>
          <li><a href="#response">Response</a></li>
          <li><a href="#terminal">Live Intel</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Request Demo</a>
      </motion.nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-content">
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Tactical Cybersecurity Ecosystem</span>
            <span className="hero-eyebrow-line" />
          </motion.div>

          <motion.div
            className="hero-partnership"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <span className="hero-brand">Binary Defense</span>
            <span className="hero-x">×</span>
            <span className="hero-brand">Palo Alto Networks</span>
          </motion.div>

          <motion.h1
            className="hero-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Defense That<br />
            <span className="accent">Thinks Ahead.</span>
          </motion.h1>

          <motion.p
            className="hero-subline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            A precision-engineered security ecosystem — translucent architecture layers,
            intelligent data pulses, and proactive threat containment at machine speed.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <a href="#architecture" className="btn-primary">
              Explore Architecture →
            </a>
            <a href="#terminal" className="btn-secondary">
              View Live Intel
            </a>
          </motion.div>
        </div>

        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar">
        <div className="stats-grid">
          {[
            { end: 1400, suffix: '+', label: 'SOC Analysts Worldwide' },
            { end: 99, suffix: '.7%', label: 'Threat Detection Rate' },
            { end: 4, suffix: 'min', label: 'Mean Time To Respond' },
            { end: 500, suffix: 'B+', label: 'Events Analyzed Daily' },
          ].map((s, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="up">
              <div className="stat-item">
                <div className="stat-number">
                  <AnimatedNumber end={s.end} />
                  <span className="unit">{s.suffix}</span>
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ── ARCHITECTURE SECTION ── */}
      <section className="section" id="architecture">
        <FadeIn direction="left">
          <div className="section-eyebrow">Architecture</div>
          <h2 className="section-title">
            A Modular Visual Language for Precision Security
          </h2>
          <p className="section-body">
            Built on translucent, layered architecture — each component is a living module
            in constant communication. Not a product stack. An ecosystem.
          </p>
        </FadeIn>

        <div className="arch-grid">
          {ARCH_CARDS.map((card, i) => (
            <FadeIn key={i} delay={i * 0.08} direction="up">
              <div className="arch-card">
                <div className="arch-card-number">{card.num}</div>
                <div className="arch-card-icon">{card.icon}</div>
                <h3 className="arch-card-title">{card.title}</h3>
                <p className="arch-card-desc">{card.desc}</p>
                <span className="arch-card-tag">{card.tag}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── THREAT RESPONSE SECTION ── */}
      <div className="threat-section" id="response">
        <div className="threat-inner">
          <FadeIn direction="left">
            <div className="threat-visual">
              <div className="threat-node threat-node-main" />
              {[1,2,3,4,5,6].map(n => (
                <div key={n} className={`threat-node threat-node-outer node-${n}`}>
                  <div className="node-dot" />
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div>
              <div className="section-eyebrow">Response Pipeline</div>
              <h2 className="section-title">
                From Signal to<br />Containment in Minutes
              </h2>
              <div className="threat-pipeline">
                {PIPELINE.map((step, i) => (
                  <div className="pipeline-step" key={i}>
                    <div className={`pipeline-indicator ${step.active ? 'active' : 'passive'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="pipeline-content">
                      <div className="pipeline-label">{step.label}</div>
                      <div className="pipeline-title">{step.title}</div>
                      <div className="pipeline-desc">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── PARTNERSHIP BANNER ── */}
      <div className="partnership-banner">
        <FadeIn direction="up">
          <h2 className="banner-headline">
            Two Leaders. One Unified Defense.
          </h2>
          <p className="banner-sub">
            The strategic alliance that elevates managed security into a precision-engineered,
            proactive ecosystem.
          </p>
          <div className="logos-row">
            <div className="logo-chip">
              <div className="logo-chip-icon bd">BD</div>
              <span className="logo-chip-name">Binary Defense</span>
            </div>
            <div className="logo-x-divider">×</div>
            <div className="logo-chip">
              <div className="logo-chip-icon pan">PAN</div>
              <span className="logo-chip-name">Palo Alto Networks</span>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* ── TERMINAL SECTION ── */}
      <section className="terminal-section" id="terminal">
        <FadeIn direction="up">
          <div className="section-eyebrow">Live Intelligence Stream</div>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>
            The SOC Never Sleeps.
          </h2>
        </FadeIn>
        <FadeIn direction="up" delay={0.15}>
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot td-red" />
              <div className="terminal-dot td-yellow" />
              <div className="terminal-dot td-green" />
              <div className="terminal-title">Binary Defense SOC — Threat Response Log — LIVE</div>
            </div>
            <div className="terminal-body">
              {TERMINAL_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  className="terminal-line"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                >
                  <span className="terminal-time">[{line.time}]</span>
                  <span className={`terminal-tag ${line.type}`}>{line.tag}</span>
                  <span className="terminal-msg">{line.msg}</span>
                </motion.div>
              ))}
              <div className="terminal-line">
                <span className="terminal-time">[07:42:14]</span>
                <span className="terminal-tag tag-info">INFO</span>
                <span className="terminal-msg">Awaiting next telemetry batch<span className="cursor-blink" /></span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="contact">
        <FadeIn direction="up">
          <p className="cta-label">Get Protected</p>
          <h2 className="cta-headline">
            Ready to Deploy the Ecosystem?
          </h2>
          <p className="cta-body">
            Join organizations who trust Binary Defense and Palo Alto Networks
            to defend their most critical assets — 24x7, at machine speed.
          </p>
          <div className="cta-actions">
            <a href="#" className="btn-primary">Request a Demo →</a>
            <a href="#" className="btn-secondary">Contact Sales</a>
          </div>
        </FadeIn>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-left">
          2025 <span>Binary Defense x Palo Alto Networks</span>. Strategic Partnership.
        </div>
        <div className="footer-right">
          <a href="#">Privacy</a>
          <a href="#">Legal</a>
          <a href="#">Security</a>
          <a href="#">Partners</a>
        </div>
      </footer>
    </div>
  )
}
