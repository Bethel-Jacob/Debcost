
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { services } from '../data/site'

const processSteps = [
  {
    number: '01',
    title: 'Initial consultation',
    copy: 'Confirm the decision, scope, available information, and required level of certainty.',
  },
  {
    number: '02',
    title: 'Information review',
    copy: 'Build an evidence-based picture of quantities, cost, progress, and risk.',
  },
  {
    number: '03',
    title: 'Proposal & appointment',
    copy: 'Present options clearly, with assumptions and commercial consequences visible.',
  },
  {
    number: '04',
    title: 'Delivery & reporting',
    copy: 'Keep the position current as the design, procurement, and construction evolve.',
  },
]

const questions = [
  'When should I engage a quantity surveyor?',
  'What information is needed to get started?',
  'Do you support projects outside Abuja?',
  'How is confidential project information handled?',
]

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Control the cost. Strengthen the outcome."
        copy="Specialist quantity surveying support, explained in practical terms and scaled to the decisions your project needs."
      />

      {/* Full Service Catalogue */}
      <section className="section service-catalogue">
        <div className="shell">
          <div className="catalogue-heading">
            <span className="eyebrow">Our services</span>
            <h2>
              Specialist support,
              <br />
              explained in practical
              <br />
              terms.
            </h2>
          </div>

          <div className="service-list">
            {services.map(({ id, title, summary, details, icon: Icon }) => (
              <article className="service-row" key={id}>
                <div className="icon-tile">
                  <Icon size={19} />
                </div>

                <div className="service-row__main">
                  <span className="eyebrow">Service</span>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>

                <div className="service-row__deliverables">
                  <span className="eyebrow">Typical deliverables</span>

                  <ul>
                    {details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <Link to={`/contact?service=${encodeURIComponent(title)}`}>
                    Discuss this service <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section how-we-work">
        <div className="shell">
          <div className="process-heading">
            <div>
              <span className="eyebrow">How we work</span>
              <h2>
                A clear route from brief to
                <br />
                delivery.
              </h2>
            </div>

            <p>
              Every appointment is scoped around the project stage,
              available information, and the level of support required.
            </p>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-step" key={step.number}>
                <span className="process-step__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="section common-questions">
        <div className="shell faq-layout">
          <div className="faq-heading">
            <span className="eyebrow">Common questions</span>
            <h2>Before we begin.</h2>
          </div>

          <div className="faq-list">
            {questions.map((question) => (
              <div className="faq-row" key={question}>
                <span>{question}</span>
                <ChevronDown size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
