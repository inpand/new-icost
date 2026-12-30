import {
  ArrowIcon,
  ChatIcon,
  LibraryIcon,
  UserIcon,
  BrainIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Ecosystem() {
  return (
    <main id="ecosystem" className="page">
      <Breadcrumb>
        <span>iCost Ecosystem</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>A connected professional ecosystem.</h1>
          <p>
            Four complementary initiatives for digital cost engineering,
            conversational AI, knowledge and career development.
          </p>
          <div className="actions">
            <ActionLink to="/icostai" variant="primary">
              Explore iCost AI
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Explore the iCost Ecosystem</h2>
        </SectionHeading>
        <div className="grid grid-2">
          <Link to="/icostai" className="card clickable">
            <div className="icon">
              <BrainIcon />
            </div>
            <h3>iCost AI</h3>
            <p>
              Interactive product should-cost estimation tool and CAD-enabled
              sheet metal workbench.
            </p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
          <Link to="/gpt" className="card clickable">
            <div className="icon">
              <ChatIcon />
            </div>
            <h3>iCostGPT</h3>
            <p>Specialized conversational assistance for cost engineering.</p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
          <Link to="/knowledge-hub" className="card clickable">
            <div className="icon">
              <LibraryIcon />
            </div>
            <h3>iCost Knowledge Hub</h3>
            <p>Technical articles, references and engineering resources.</p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
          <Link to="/talent" className="card clickable">
            <div className="icon">
              <UserIcon />
            </div>
            <h3>iCost Talent Connect</h3>
            <p>Professional career and employer connections.</p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Find the right initiative.</h2>
          <p>Ask about program participation or platform availability.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Ecosystem Enquiry'}
          >
            Contact iCost Academy
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
