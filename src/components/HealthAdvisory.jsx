import React, { useState } from 'react';

const organImpacts = [
  {
    title: 'Lungs',
    impact: 'Fine particles inflame airways, triggering asthma, bronchitis, and long-term capacity reduction.',
    icon: (
      <svg width="40" height="40" style={{ color: '#f43f5e' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v4M7 8c-1.5 0-3 1.5-3 4v8h12v-8c0-2.5-1.5-4-3-4M7 16v4M17 16v4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: 'Heart',
    impact: 'Microscopic pollutants pass into blood, causing inflammation, arterial stiffness, and clotting risk.',
    icon: (
      <svg width="40" height="40" style={{ color: '#ef4444' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Skin',
    impact: 'Smog and soot block pores, leading to oxidative stress, moisture loss, and premature aging.',
    icon: (
      <svg width="40" height="40" style={{ color: '#f59e0b' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 16c0-2.2-1.8-4-4-4h-2c-2.2 0-4 1.8-4 4v4h10v-4z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Eyes',
    impact: 'Gaseous pollutants like ozone and nitrogen dioxide cause burning sensations, redness, and dry eyes.',
    icon: (
      <svg width="40" height="40" style={{ color: '#0ea5e9' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Brain',
    impact: 'Pollutant exposure is linked to cognitive fog, headaches, reduced concentration, and long-term neurological decline.',
    icon: (
      <svg width="40" height="40" style={{ color: '#6366f1' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9.5 2a3.5 3.5 0 0 0-3.5 3.5v.55A3.5 3.5 0 0 0 4 9.34v1.32a3.5 3.5 0 0 0-1 2.47V15.5A3.5 3.5 0 0 0 6.5 19h.55A3.5 3.5 0 0 0 10 21.45V22" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.5 2a3.5 3.5 0 0 1 3.5 3.5v.55A3.5 3.5 0 0 1 20 9.34v1.32a3.5 3.5 0 0 1 1 2.47V15.5A3.5 3.5 0 0 1 17.5 19h-.55A3.5 3.5 0 0 1 14 21.45V22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Immune System',
    impact: 'Chronic exposure weakens immune response, increasing susceptibility to respiratory infections and slower recovery times.',
    icon: (
      <svg width="40" height="40" style={{ color: '#10b981' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2 3 6v6c0 5 4 9.5 9 10 5-.5 9-5 9-10V6l-9-4Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
];

const audiences = {
  general: {
    label: 'General Public',
    desc: 'Advisories and tips for healthy adults with no pre-existing conditions.',
    tips: [
      {
        title: 'Wearing Mask',
        detail: 'Use an N95/N99 mask during peak traffic hours or when AQI exceeds 150.',
        priority: 'Medium',
        badgeClass: 'badge-warning',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="10" rx="2" />
            <path d="M12 2a5 5 0 0 0-5 5v4h10V7a5 5 0 0 0-5-5z" />
          </svg>
        )
      },
      {
        title: 'Monitor Ventilation',
        detail: 'Keep windows closed when local AQI is high; open them during clean wind hours.',
        priority: 'High',
        badgeClass: 'badge-danger',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M12 3v18M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
          </svg>
        )
      },
      {
        title: 'Optimize Exercise',
        detail: 'Shift intense cardio sessions indoors if the AQI rises above 100.',
        priority: 'Low',
        badgeClass: 'badge-info',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v8H2Z" />
            <path d="M6 2v6M14 2v6" />
          </svg>
        )
      }
    ]
  },
  sensitive: {
    label: 'Sensitive Groups',
    desc: 'Essential guidance for individuals with asthma, heart conditions, or allergies.',
    tips: [
      {
        title: 'Rescue Inhaler',
        detail: 'Keep prescribed quick-relief medication handy at all times when outdoors.',
        priority: 'High',
        badgeClass: 'badge-danger',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 9h16v11H4zM4 5h6v4H4zM14 5h6v4h-6z" />
          </svg>
        )
      },
      {
        title: 'Run Air Purifiers',
        detail: 'Keep HEPA filters active in your bedroom and workspace to reduce indoor triggers.',
        priority: 'High',
        badgeClass: 'badge-danger',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7" />
          </svg>
        )
      },
      {
        title: 'Limit Exposure',
        detail: 'Avoid walking near main roads during peak congestion and early mornings.',
        priority: 'Medium',
        badgeClass: 'badge-warning',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4l3 3" />
          </svg>
        )
      }
    ]
  },
  vulnerable: {
    label: 'Children & Elderly',
    desc: 'Protective actions tailored for developing lungs and older age groups.',
    tips: [
      {
        title: 'Avoid Morning Walks',
        detail: 'Air pollutants settle close to the ground in the early morning; walk in the afternoon instead.',
        priority: 'High',
        badgeClass: 'badge-danger',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )
      },
      {
        title: 'Nutritious Diet',
        detail: 'Consume foods rich in Vitamin C, E, and Omega-3 to help combat system-wide oxidative stress.',
        priority: 'Medium',
        badgeClass: 'badge-warning',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 16a6 6 0 1 1 6-6 6 6 0 0 1-6 6Z" />
          </svg>
        )
      },
      {
        title: 'Indoor Play',
        detail: 'Keep kids active with creative indoor activities instead of playing outdoors when AQI exceeds 100.',
        priority: 'High',
        badgeClass: 'badge-danger',
        icon: (
          <svg width="28" height="28" style={{ color: '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 22h20L12 2Z" />
          </svg>
        )
      }
    ]
  }
};

export default function HealthAdvisory() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <section data-testid="health-advisory" className="panel health-advisory-panel">
      <div className="panel-head">
        <h2>Health Advisory Hub</h2>
        <p>How current air quality impacts your organs, and recommended steps to protect yourself.</p>
      </div>

      <h3 className="section-subtitle">Organ-Specific Impacts</h3>
      <div className="organ-cards-container">
        {organImpacts.map((organ) => (
          <div key={organ.title} className="organ-flip-card">
            <div className="organ-flip-card-inner">
              
              <div className="organ-flip-card-front flex flex-col items-center justify-center p-6 text-center">
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '16px',
                    background: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {organ.icon}
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  {organ.title}
                </h3>
            
              </div>

              <div className="organ-flip-card-back flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-base font-bold mb-2 pb-1.5 border-b border-white/20 w-full">
                  {organ.title}
                </h3>
                <p className="text-xs leading-relaxed opacity-95">
                  {organ.impact}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="divider-line" />

      <div className="tabs-container">
        <div className="tabs-header">
          <h3 className="section-subtitle">Tailored Health Recommendations</h3>
          <div className="tabs-list-buttons">
            {Object.keys(audiences).map((key) => (
              <button
                key={key}
                type="button"
                className={`tab-btn ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {audiences[key].label}
              </button>
            ))}
          </div>
        </div>

        <p className="tab-description">{audiences[activeTab].desc}</p>

        <div className="recommendations-grid">
          {audiences[activeTab].tips.map((tip) => (
            <div key={tip.title} className="rec-card">
              <div className="face face1">
                <span className={`priority-badge ${tip.badgeClass} mb-2 self-center`}>
                  {tip.priority}
                </span>
                <p className="content">{tip.detail}</p>
              </div>

              <div className="face face2">
                <div className="rec-header-content">
                  <div style={{ padding: '8px', borderRadius: '12px', background: 'rgba(255,255,255,0.2)' }}>
                    {tip.icon}
                  </div>
                  <h3>{tip.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}