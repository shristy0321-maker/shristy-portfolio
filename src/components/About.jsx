import './About.css'

function About() {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '15+', label: 'Products Shipped' },
    { number: '3', label: 'Industries' },
    { number: '10M+', label: 'Users Impacted' },
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Driving Product Success Through Strategy & User Insight</h2>
        </div>

        <div className="about-content">
          <div className="about-bio">
            <p>
              I'm a product manager with a passion for creating digital experiences that
              solve real problems. With a background spanning fintech, healthcare, and
              SaaS platforms, I bring a unique perspective to every project.
            </p>
            <p>
              My approach combines deep user research, data analysis, and cross-functional
              collaboration to deliver products that balance user needs with business goals.
              I believe in building iteratively, measuring relentlessly, and always keeping
              the user at the center of every decision.
            </p>
            <p>
              When I'm not crafting product strategies, you'll find me mentoring aspiring
              PMs, writing about product management, or exploring new technologies that
              could shape the future of digital products.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-highlights">
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3>Product Strategy</h3>
            <p>From vision to roadmap, I align product direction with market opportunities and business objectives.</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3>User Research</h3>
            <p>Deep user interviews, surveys, and usability testing to uncover insights that drive product decisions.</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <h3>Data-Driven</h3>
            <p>Leveraging analytics and metrics to measure success, validate hypotheses, and optimize product performance.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
