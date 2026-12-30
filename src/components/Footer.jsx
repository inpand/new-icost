import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label="iCost Academy home">
            <svg viewBox="0 0 3914 1990" aria-hidden="true">
              <svg
                width="3914"
                height="1690"
                viewBox="0 0 3914 1690"
                overflow="hidden"
              >
                <image
                  href="/icost_academy_logo_client_final.png"
                  width="3914"
                  height="1990"
                />
              </svg>
              <text
                x="1957"
                y="1935"
                textAnchor="middle"
                fill="#071d49"
                fontFamily="Georgia, serif"
                fontSize="250"
                fontWeight="700"
              >
                School of Cost Engineering
              </text>
            </svg>
          </Link>
          <p>Empowering Cost Engineers</p>
          <p>
            Professional learning, competency development and industry-focused
            engineering solutions.
          </p>
          <Link to="/contact" className="link">
            Connect with iCost Academy <ArrowIcon />
          </Link>
        </div>
        <div className="footer-group">
          <h3>Academy</h3>
          <Link to="/" className="">
            Home
          </Link>
          <Link to="/about" className="">
            About iCost Academy
          </Link>
          <Link to="/success" className="">
            Student Success Stories
          </Link>
          <Link to="/contact" className="">
            Contact
          </Link>
          <Link to="/faq" className="">
            FAQ
          </Link>
        </div>
        <div className="footer-group">
          <h3>Services</h3>
          <Link to="/programs" className="">
            Programs
          </Link>
          <Link to="/certifications" className="">
            Certifications
          </Link>
          <Link to="/corporate" className="">
            Corporate Solutions
          </Link>
          <Link to="/costdex" className="">
            CostDEX
          </Link>
        </div>
        <div className="footer-group">
          <h3>iCost Ecosystem</h3>
          <Link to="/icostai" className="">
            iCost AI
          </Link>
          <Link to="/gpt" className="">
            iCostGPT
          </Link>
          <Link to="/knowledge-hub" className="">
            iCost Knowledge Hub
          </Link>
          <Link to="/talent" className="">
            iCost Talent Connect
          </Link>
        </div>
        <div className="footer-group">
          <h3>Member support</h3>
          <Link to="/login" className="">
            Member Login
          </Link>
          <Link to="/verify" className="">
            Certificate Verification
          </Link>
          <Link to="/policies" className="">
            Policies
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 iCost Academy. All rights reserved.</span>
      </div>
    </footer>
  )
}
