import React, { useState } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { IconCheck, IconShield } from './Icons';
import techMacroImg from '../assets/images/tech-bzflex-macro.webp';

interface TechnologySectionProps {
  lang: Lang;
}

export const TechnologySection: React.FC<TechnologySectionProps> = ({ lang }) => {
  const [mode, setMode] = useState<'rest' | 'impact'>('rest');
  const t = UI_COPY[lang].tech;

  const bullets = mode === 'rest' ? t.modeRestBullets : t.modeImpactBullets;

  return (
    <section id="technology" className="section section-dark">
      <div className="container">
        <div className="section-header section-header-dark">
          <h2 className="section-title">{t.heading}</h2>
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

            <div className="physics-diagram" aria-live="polite">
              <div className="physics-diagram-head">
                <span className="physics-state-label">
                  {mode === 'rest' ? t.modeRestTitle : t.modeImpactTitle}
                </span>
                <span className="mono-metric">
                  {mode === 'rest'
                    ? lang === 'en'
                      ? 'STRAIN RATE: LOW'
                      : '应变率：低速舒展'
                    : lang === 'en'
                      ? 'STRAIN RATE: HIGH · LOCKED'
                      : '应变率：高速瞬时锁死'}
                </span>
              </div>

              <svg
                viewBox="0 0 520 150"
                className={`physics-svg is-${mode}`}
                role="img"
                aria-label={
                  mode === 'rest'
                    ? 'Diagram showing free-flowing viscoelastic polymer chains flexing smoothly during normal motion'
                    : 'Diagram showing kinetic impact energy locking polymer chains and dispersing force laterally across the pad'
                }
              >
                <rect x="0" y="0" width="520" height="150" fill="#181C21" rx="8" />
                {mode === 'rest' ? (
                  <>
                    <path
                      d="M40 52 Q 130 30, 220 52 T 400 52 T 480 52"
                      stroke="#6E7784"
                      strokeWidth="2.5"
                      fill="none"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M40 86 Q 130 64, 220 86 T 400 86 T 480 86"
                      stroke="#D94E04"
                      strokeWidth="3"
                      fill="none"
                    />
                    <path
                      d="M40 118 Q 130 98, 220 118 T 400 118 T 480 118"
                      stroke="#6E7784"
                      strokeWidth="2.5"
                      fill="none"
                      strokeDasharray="6 6"
                    />
                    {[85, 175, 260, 345, 435].map((cx) => (
                      <g key={cx}>
                        <circle cx={cx} cy={52} r="6" fill="#2A3038" stroke="#9AA3B0" strokeWidth="1.5" />
                        <circle cx={cx} cy={86} r="7" fill="#D94E04" />
                        <circle cx={cx} cy={118} r="6" fill="#2A3038" stroke="#9AA3B0" strokeWidth="1.5" />
                      </g>
                    ))}
                  </>
                ) : (
                  <>
                    <line x1="260" y1="8" x2="260" y2="44" stroke="#F97316" strokeWidth="3.5" />
                    <polygon points="260,52 252,38 268,38" fill="#F97316" />
                    <path d="M260 56 L 110 88" stroke="#F97316" strokeWidth="2.5" />
                    <path d="M260 56 L 410 88" stroke="#F97316" strokeWidth="2.5" />
                    <path d="M260 56 L 175 112" stroke="#D94E04" strokeWidth="2.5" />
                    <path d="M260 56 L 345 112" stroke="#D94E04" strokeWidth="2.5" />
                    {[90, 146, 203, 260, 317, 374, 430].map((x) => (
                      <g key={x}>
                        <polygon
                          points={`${x},64 ${x + 16},74 ${x + 16},94 ${x},104 ${x - 16},94 ${x - 16},74`}
                          fill={Math.abs(x - 260) <= 60 ? 'rgba(217,78,4,0.35)' : 'rgba(217,78,4,0.14)'}
                          stroke="#D94E04"
                          strokeWidth="1.75"
                        />
                        <circle cx={x} cy={84} r="3.5" fill="#F3F4F6" />
                      </g>
                    ))}
                    <line x1="65" y1="126" x2="455" y2="126" stroke="#9AA3B0" strokeWidth="1.5" strokeDasharray="4 4" />
                  </>
                )}
              </svg>
            </div>
          </div>

          <div className="tech-interactive-col">
            <div className="mode-toggle-bar" role="tablist" aria-label="Material behavior state">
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

            <ul className="tech-bullet-list">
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
