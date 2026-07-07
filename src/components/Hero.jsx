import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text animate-fade-in-up">
          <span className="hero-label">Product Manager</span>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Shristy</span>
          </h1>
          <p className="hero-description">
            I turn complex problems into elegant product solutions.
            Passionate about user-centric design, data-driven decisions,
            and building products that make a difference.
          </p>
          <div className="hero-actions">
            <a href="#case-studies" className="btn btn-primary">
              View Case Studies
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>
        <div className="hero-visual animate-fade-in">
          <div className="hero-image-wrapper">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Product team collaboration"
              className="hero-image"
            />
            <div className="hero-image-overlay"></div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero
