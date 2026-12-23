import React, { useState } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { IconCheck, IconShield } from './Icons';
import { useReveal } from '../hooks/useScrollMotion';
import techMacroImg from '../assets/images/tech-bzflex-macro.webp';

interface TechnologySectionProps {
  lang: Lang;
}

export const TechnologySection: React.FC<TechnologySectionProps> = ({ lang }) => {
  const [mode, setMode] = useState<'rest' | 'impact'>('rest');
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const { ref: revealRef, visible } = useReveal();
  const t = UI_COPY[lang].tech;
  const bullets = mode === 'rest' ? t.modeRestBullets : t.modeImpactBullets;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <section id="technology" className="section section-dark">
      <div
        ref={revealRef}
        className={`container reveal-group ${visible ? 'is-visible' : ''}`}
      >
        <div className="section-header section-header-dark">
          <span className="index-code index-code-dark">
            01 / {lang === 'en' ? 'NON-NEWTONIAN PHYSICS' : '非牛顿流体力学工程'}
          </span>
          <h1 className="section-title">{t.heading}</h1>
          <p className="section-lead">{t.lead}</p>
        </div>

        <div className="tech-grid">
          <div className="tech-visual-col">
            <figure className="tech-photo-frame">
              <img
                src={techMacroImg}
                alt={
                  lang === 'en'
                    ? 'Macro view of BZ-Flex hexagonal perforated viscoelastic polyurethane impact pad flexing over slate block'
                    : 'BZ-Flex 蜂窝透气非牛顿流体慢回弹 PU 吸能护甲微距弯曲实拍'
                }
                width={1152}
                height={864}
                decoding="async"
                className="tech-macro-img"
              />
              <figcaption className="tech-photo-caption">
                <span>
                  {lang === 'en'
                    ? 'BZ-Flex™ Hex-Vent Elastomer · 9–16 mm Molded Profile'
                    : 'BZ-Flex™ 蜂窝透气吸能弹性体 · 9–16 mm 精密模塑截面'}
                </span>
                <span className="mono-metric">-10°C ~ +45°C</span>
              </figcaption>
            </figure>

            <div
              className="physics-diagram"
              aria-live="polite"
              onPointerMove={handlePointerMove}
              style={
                {
                  '--mx': `${spot.x}%`,
                  '--my': `${spot.y}%`,
                } as React.CSSProperties
              }
            >
              <div className="physics-diagram-head">
                <span className="physics-state-label">
                  <span className={`state-dot is-${mode}`} aria-hidden="true" />
                  {mode === 'rest' ? t.modeRestTitle : t.modeImpactTitle}
                </span>
                <span className="mono-metric">
                  {mode === 'rest'
                    ? lang === 'en'
                      ? 'STRAIN RATE · LOW'
                      : '应变率 · 低速舒展'
                    : lang === 'en'
                      ? 'STRAIN RATE · IMPACT LOCK'
                      : '应变率 · 高速瞬时锁死'}
                </span>
              </div>

              <svg
                viewBox="0 0 520 156"
                className={`physics-svg is-${mode}`}
                role="img"
                aria-label={
                  mode === 'rest'
                    ? 'Diagram showing free-flowing viscoelastic polymer chains flexing smoothly during normal motion'
                    : 'Diagram showing kinetic impact energy locking polymer chains and dispersing force laterally across the pad'
                }
              >
                <defs>
                  <radialGradient id="impactGlow" cx="50%" cy="40%" r="48%">
                    <stop offset="0%" stopColor="#E56B2B" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#E56B2B" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect x="0" y="0" width="520" height="156" fill="#0F1216" rx="0" />
                {mode === 'rest' ? (
                  <g className="polymer-wave-group">
                    <path
                      d="M36 52 Q 130 28, 224 52 T 412 52 T 484 52"
                      stroke="#4B5563"
                      strokeWidth="1.75"
                      fill="none"
                      strokeDasharray="5 6"
                    />
                    <path
                      d="M36 86 Q 130 62, 224 86 T 412 86 T 484 86"
                      stroke="#E56B2B"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    <path
                      d="M36 120 Q 130 98, 224 120 T 412 120 T 484 120"
                      stroke="#4B5563"
                      strokeWidth="1.75"
                      fill="none"
                      strokeDasharray="5 6"
                    />
                    {[84, 172, 260, 348, 436].map((cx) => (
                      <g key={cx}>
                        <circle cx={cx} cy={52} r="4.5" fill="#1C222B" stroke="#7D8696" strokeWidth="1.25" />
                        <circle cx={cx} cy={86} r="6" fill="#E56B2B" />
                        <circle cx={cx} cy={120} r="4.5" fill="#1C222B" stroke="#7D8696" strokeWidth="1.25" />
                      </g>
                    ))}
                  </g>
                ) : (
                  <g className="polymer-lock-group">
                    <rect x="0" y="0" width="520" height="156" fill="url(#impactGlow)" rx="0" />
                    <circle cx="260" cy="64" r="26" fill="none" stroke="#E56B2B" strokeWidth="1.25" className="impact-ripple ripple-1" />
                    <circle cx="260" cy="64" r="54" fill="none" stroke="#E56B2B" strokeWidth="1" className="impact-ripple ripple-2" />
                    <line x1="260" y1="10" x2="260" y2="44" stroke="#F49A64" strokeWidth="2.75" strokeLinecap="round" />
                    <polygon points="260,52 253,40 267,40" fill="#F49A64" />
                    <path d="M260 58 L 106 94" stroke="#E56B2B" strokeWidth="2" strokeOpacity="0.85" />
                    <path d="M260 58 L 414 94" stroke="#E56B2B" strokeWidth="2" strokeOpacity="0.85" />
                    <path d="M260 58 L 178 118" stroke="#F49A64" strokeWidth="1.75" strokeOpacity="0.65" />
                    <path d="M260 58 L 342 118" stroke="#F49A64" strokeWidth="1.75" strokeOpacity="0.65" />
                    {[90, 146, 203, 260, 317, 374, 430].map((x) => (
                      <g key={x}>
                        <polygon
                          points={`${x},68 ${x + 15},77 ${x + 15},96 ${x},105 ${x - 15},96 ${x - 15},77`}
                          fill={Math.abs(x - 260) <= 60 ? 'rgba(229,107,43,0.28)' : 'rgba(229,107,43,0.1)'}
                          stroke="#E56B2B"
                          strokeWidth="1.35"
                        />
                        <circle cx={x} cy={86.5} r="2.75" fill="#F5F6F8" />
                      </g>
                    ))}
                    <line x1="68" y1="130" x2="452" y2="130" stroke="#6B7484" strokeWidth="1.25" strokeDasharray="3 5" />
                  </g>
                )}
              </svg>
            </div>
          </div>

          <div className="tech-interactive-col">
            <div className={`mode-toggle-bar is-${mode}`} role="tablist" aria-label="Material behavior state">
              <span className="mode-thumb" aria-hidden="true" />
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'rest'}
                className={`mode-tab ${mode === 'rest' ? 'is-active' : ''}`}
                onClick={() => setMode('rest')}
              >
                <span className="mode-tab-title">{t.modeRestTitle}</span>
                <span className="mode-tab-sub">{t.modeRestSub}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'impact'}
                className={`mode-tab ${mode === 'impact' ? 'is-active' : ''}`}
                onClick={() => setMode('impact')}
              >
                <span className="mode-tab-title">{t.modeImpactTitle}</span>
                <span className="mode-tab-sub">{t.modeImpactSub}</span>
              </button>
            </div>

            <ul key={mode} className="tech-bullet-list is-swapping">
              {bullets.map((line) => (
                <li key={line}>
                  <IconCheck size={16} className="bullet-icon" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="compliance-box">
              <IconShield size={18} className="compliance-icon" />
              <p>{t.complianceNote}</p>
            </div>
          </div>
        </div>

        <div className="comparison-block">
          <h3 className="comparison-title">{t.tableTitle}</h3>
          <div className="table-scroll">
            <table className="spec-compare-table">
              <thead>
                <tr>
                  {t.tableHeaders.map((head, idx) => (
                    <th key={head} scope="col" className={idx === 1 ? 'col-highlight' : ''}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.tableRows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row">{row[0]}</th>
                    <td className="col-highlight">{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
