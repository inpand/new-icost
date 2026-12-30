import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Success() {
  return (
    <main id="success" className="page">
      <Breadcrumb>
        <Link to="/about">About</Link>
        <span> / </span>
        <span>Student Success Stories</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Our learners. Their professional journeys.</h1>
          <p>
            Learner experiences, career milestones and professional development.
          </p>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Student stories</h2>
        </SectionHeading>
        <div className="quiet-empty">
          <h3>Share your learning journey</h3>
          <p>
            Verified student stories and approved photographs will be published
            with the learners’ consent. If you have completed a program, we
            welcome your story.
          </p>
          <ActionLink
            to="/contact"
            variant="primary"
            category={'Student Success Story'}
          >
            Submit a success story
          </ActionLink>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Learner community</h2>
        </SectionHeading>
        <p>
          Our community connects professionals across engineering,
          manufacturing, sourcing and commercial functions.
        </p>
        <Link to="/about" className="link">
          About our community <ArrowIcon />
        </Link>
      </section>
    </main>
  )
}
