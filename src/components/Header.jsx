import {
  MenuIcon,
  ChevronIcon,
  ArrowIcon,
  EducationIcon,
  AwardIcon,
  BuildingIcon,
  CalculatorIcon,
  ChatIcon,
  LibraryIcon,
  UserIcon,
  ProfileIcon,
} from '../components/Icons'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useRef, useEffect, createContext, useContext } from 'react'
import { NavLink } from 'react-router-dom'
const ActiveGroup = createContext(null)
function NavItem({ to, className = '', children }) {
  const parent = useContext(ActiveGroup)
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        [className, isActive || parent === to ? 'active' : ''].join(' ').trim()
      }
    >
      {children}
    </NavLink>
  )
}
export default function Header({ parent }) {
  return (
    <ActiveGroup.Provider value={parent}>
      <Navigation />
    </ActiveGroup.Provider>
  )
}
function Navigation() {
  const [mobile, setMobile] = useState(false)
  const [dropdown, setDropdown] = useState(null)
  const headerRef = useRef(null)
  function toggleMenu() {
    setMobile(!mobile)
    setDropdown(null)
  }
  useEffect(() => {
    if (!dropdown && !mobile) return
    function close() {
      setDropdown(null)
      setMobile(false)
    }
    function outside(event) {
      if (!headerRef.current?.contains(event.target)) close()
    }
    function escape(event) {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [dropdown, mobile])
  return (
    <header ref={headerRef} className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="iCost Academy home">
          <svg
            viewBox="0 37 500 93"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="academy-nav-logo-img"
          >
            <defs>
              <image
                id="academy-header-logo"
                href="/icost_academy_logo_horizontal_v3(1).png"
                width="500"
                height="167"
              />
            </defs>
            <svg
              width="211"
              height="167"
              viewBox="0 0 211 167"
              overflow="hidden"
            >
              <use href="#academy-header-logo" />
            </svg>
            <svg
              x="211"
              y="47"
              width="289"
              height="33"
              viewBox="211 52 289 33"
              overflow="hidden"
            >
              <use href="#academy-header-logo" />
            </svg>
            <line
              x1="211"
              y1="86"
              x2="497"
              y2="86"
              stroke="#008cff"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x="354"
              y="109"
              textAnchor="middle"
              fill="#071d49"
              fontFamily="Georgia, serif"
              fontSize="20"
              fontWeight="700"
            >
              School of Cost Engineering
            </text>
          </svg>
        </Link>
        <button
          className="mobile-menu"
          type="button"
          onClick={toggleMenu}
          aria-label={mobile ? 'Close menu' : 'Open menu'}
          aria-expanded={mobile}
          aria-controls="main-nav"
        >
          {mobile ? <X aria-hidden="true" /> : <MenuIcon />}
          <span>{mobile ? 'Close' : 'Menu'}</span>
        </button>
        <nav
          className={mobile ? 'mobile-open' : ''}
          id="main-nav"
          aria-label="Main navigation"
        >
          <NavItem to="/" className="">
            Home
          </NavItem>
          <NavItem to="/about" className="">
            About
          </NavItem>
          <div
            className={dropdown === 'services' ? 'nav-drop open' : 'nav-drop'}
          >
            <NavItem to="/services" className="nav-parent">
              Services
            </NavItem>
            <button
              type="button"
              className="drop-toggle"
              aria-label="Services menu"
              aria-expanded={dropdown === 'services'}
              onClick={() =>
                setDropdown(dropdown === 'services' ? null : 'services')
              }
            >
              <ChevronIcon />
            </button>
            <div className="dropdown">
              <NavItem to="/services" className="drop-overview">
                Overview <ArrowIcon />
              </NavItem>
              <NavItem to="/programs">
                <div className="icon">
                  <EducationIcon />
                </div>
                <div>
                  <strong>Programs</strong>
                  <span>Individual learning</span>
                </div>
              </NavItem>
              <NavItem to="/certifications">
                <div className="icon">
                  <AwardIcon />
                </div>
                <div>
                  <strong>Certifications</strong>
                  <span>Professional qualifications</span>
                </div>
              </NavItem>
              <NavItem to="/corporate">
                <div className="icon">
                  <BuildingIcon />
                </div>
                <div>
                  <strong>Corporate Solutions</strong>
                  <span>Enterprise capability and talent support</span>
                </div>
              </NavItem>
              <NavItem to="/costdex">
                <div className="icon">
                  <CalculatorIcon />
                </div>
                <div>
                  <strong>CostDEX</strong>
                  <span>Professional should-costing services</span>
                </div>
              </NavItem>
            </div>
          </div>
          <div
            className={dropdown === 'ecosystem' ? 'nav-drop open' : 'nav-drop'}
          >
            <NavItem to="/ecosystem" className="nav-parent">
              iCost Ecosystem
            </NavItem>
            <button
              type="button"
              className="drop-toggle"
              aria-label="iCost Ecosystem menu"
              aria-expanded={dropdown === 'ecosystem'}
              onClick={() =>
                setDropdown(dropdown === 'ecosystem' ? null : 'ecosystem')
              }
            >
              <ChevronIcon />
            </button>
            <div className="dropdown">
              <NavItem to="/ecosystem" className="drop-overview">
                Overview <ArrowIcon />
              </NavItem>
              <NavItem to="/icostai">
                <div className="icon">
                  <CalculatorIcon />
                </div>
                <div>
                  <strong>iCost AI</strong>
                  <span>Product should-cost estimation tool</span>
                </div>
              </NavItem>
              <NavItem to="/gpt">
                <div className="icon">
                  <ChatIcon />
                </div>
                <div>
                  <strong>iCostGPT</strong>
                  <span>Conversational engineering intelligence</span>
                </div>
              </NavItem>
              <NavItem to="/knowledge-hub">
                <div className="icon">
                  <LibraryIcon />
                </div>
                <div>
                  <strong>iCost Knowledge Hub</strong>
                  <span>Technical resources and insights</span>
                </div>
              </NavItem>
              <NavItem to="/talent">
                <div className="icon">
                  <UserIcon />
                </div>
                <div>
                  <strong>iCost Talent Connect</strong>
                  <span>Career and talent connections</span>
                </div>
              </NavItem>
            </div>
          </div>
          <NavItem to="/contact" className="">
            Contact
          </NavItem>
          <NavItem to="/faq" className="">
            FAQ
          </NavItem>
          <NavItem to="/login" className="member-button">
            <ProfileIcon /> Member Login
          </NavItem>
        </nav>
      </div>
    </header>
  )
}
