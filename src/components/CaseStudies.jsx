import { useState } from 'react'
import './CaseStudies.css'

const caseStudies = [
  {
    id: 1,
    title: 'FinFlow: Mobile Banking Reimagined',
    category: 'Fintech',
    image: 'https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=800',
    summary: 'Led the complete redesign of a mobile banking app serving 2M+ users, resulting in 35% increase in daily active users.',
    challenge: 'Users were abandoning the app due to complex navigation and slow transaction processing. NPS score was critically low at 12.',
    approach: 'Conducted 50+ user interviews, mapped customer journeys, and implemented a new information architecture. Collaborated with engineering to optimize API response times by 60%.',
    results: [
      '35% increase in DAU within 3 months',
      'NPS improved from 12 to 58',
      '85% reduction in transaction time',
      '$4.2M increase in digital revenue',
    ],
    tags: ['User Research', 'UX Redesign', 'Mobile', 'Performance'],
  },
  {
    id: 2,
    title: 'HealthHub: Patient Portal Transformation',
    category: 'Healthcare',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
    summary: 'Transformed a legacy patient portal into a modern healthcare platform, improving patient engagement by 200%.',
    challenge: 'Legacy system had 40% login abandonment rate and poor patient satisfaction scores. Healthcare providers struggled with inefficient workflows.',
    approach: 'Led cross-functional team of 12 to redesign patient and provider experiences. Implemented HIPAA-compliant chat, appointment scheduling, and health records access.',
    results: [
      '200% increase in patient engagement',
      '40% login abandonment reduced to 8%',
      '95% patient satisfaction rating',
      'Deployed to 150+ healthcare facilities',
    ],
    tags: ['Healthcare', 'Platform Design', 'Compliance', 'Stakeholder Management'],
  },
  {
    id: 3,
    title: 'SaaSify: B2B Onboarding Optimization',
    category: 'SaaS',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
    summary: 'Redesigned the onboarding experience for a B2B SaaS platform, reducing time-to-value by 60%.',
    challenge: 'New enterprise customers took 45 days on average to reach activation. Sales reported high churn risk during implementation phase.',
    approach: 'Created guided onboarding flows with interactive tutorials. Built in-product messaging system for proactive customer success engagement. Implemented modular setup process.',
    results: [
      'Time-to-value reduced from 45 to 18 days',
      '45% improvement in trial-to-paid conversion',
      '30% reduction in support tickets',
      'Implemented gamification increasing feature adoption by 40%',
    ],
    tags: ['Onboarding', 'B2B', 'SaaS', 'Growth'],
  },
]

function CaseStudies() {
  const [activeCase, setActiveCase] = useState(null)

  return (
    <section id="case-studies" className="case-studies">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Case Studies</span>
          <h2 className="section-title">Real Products. Real Impact.</h2>
          <p className="section-description">
            Explore how I've tackled complex product challenges and delivered measurable outcomes across industries.
          </p>
        </div>

        <div className="case-studies-grid">
          {caseStudies.map((study) => (
            <article key={study.id} className="case-card">
              <div className="case-image-wrapper">
                <img src={study.image} alt={study.title} className="case-image" />
                <span className="case-category">{study.category}</span>
              </div>

              <div className="case-content">
                <h3 className="case-title">{study.title}</h3>
                <p className="case-summary">{study.summary}</p>

                <div className="case-tags">
                  {study.tags.map((tag, index) => (
                    <span key={index} className="case-tag">{tag}</span>
                  ))}
                </div>

                <button
                  className="case-expand-btn"
                  onClick={() => setActiveCase(activeCase === study.id ? null : study.id)}
                >
                  {activeCase === study.id ? 'View Less' : 'View Details'}
                  <svg
                    className={`case-expand-icon ${activeCase === study.id ? 'rotated' : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {activeCase === study.id && (
                  <div className="case-details animate-fade-in">
                    <div className="case-detail-section">
                      <h4>The Challenge</h4>
                      <p>{study.challenge}</p>
                    </div>

                    <div className="case-detail-section">
                      <h4>My Approach</h4>
                      <p>{study.approach}</p>
                    </div>

                    <div className="case-detail-section case-results">
                      <h4>Results</h4>
                      <ul>
                        {study.results.map((result, index) => (
                          <li key={index}>{result}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CaseStudies
