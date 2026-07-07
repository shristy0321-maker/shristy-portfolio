import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-left">
          <a href="#home" className="footer-logo">Shristy</a>
          <p className="footer-tagline">Building products that matter.</p>
        </div>

        <nav className="footer-nav">
          <a href="#about">About</a>
          <a href="#case-studies">Case Studies</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-right">
          <p className="footer-copyright">&copy; {currentYear} Shristy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
