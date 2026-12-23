import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { useReveal } from '../hooks/useScrollMotion';

interface OemFactorySectionProps {
  lang: Lang;
}

export const OemFactorySection: React.FC<OemFactorySectionProps> = ({ lang }) => {
  const t = UI_COPY[lang].oem;
  const { ref: revealRef, visible } = useReveal();

  return (
    <section id="oem" className="section section-alt">
      <div
        ref={revealRef}
        className={`container reveal-group ${visible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="index-code">
            01 / {lang === 'en' ? 'MANUFACTURING & OEM' : '源头智造与 OEM 体系'}
          </span>
          <h1 className="section-title">{t.heading}</h1>
          <p className="section-lead">{t.lead}</p>
        </div>

        <div className="oem-block">
          <h3 className="subsection-title">{t.stepsTitle}</h3>
          <ol className="workflow-track">
            {t.steps.map((step) => (
              <li key={step.num} className="workflow-step">
                <div className="step-head">
                  <span className="step-num">{step.num}</span>
                  <span className="step-timeline">{step.timeline}</span>
                </div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-desc">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="oem-split-layout">
          <div>
            <h3 className="subsection-title">{t.capabilitiesTitle}</h3>
            <div className="capability-list">
              {t.capabilities.map((cap) => (
                <div key={cap.title} className="capability-item">
                  <h4>{cap.title}</h4>
                  <p>{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="factory" className="factory-profile-card">
            <h3 className="subsection-title">{t.factoryTitle}</h3>
            <dl className="factory-dl">
              {t.factoryRows.map((row) => (
                <div key={row.label} className="factory-row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
