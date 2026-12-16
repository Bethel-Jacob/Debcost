
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { services } from '../data/site'

const processSteps = [
  {
    number: '01',
    title: 'Initial consultation',
    copy: 'We discuss the project, stage, priorities, and immediate questions.',
  },
  {
    number: '02',
    title: 'Information review',
    copy: 'We assess drawings, scope, programme, and available commercial records.',
  },
  {
    number: '03',
    title: 'Proposal & appointment',
    copy: 'You receive a clear service scope, deliverables, and fee basis.',
  },
  {
    number: '04',
    title: 'Delivery & reporting',
    copy: 'Advice is documented, explained, and updated at agreed milestones.',
  },
]

const questions = [
  'When should I appoint a quantity surveyor?',
  'What information is needed to get started?',
  'Do you support projects outside Abuja?',
  'How is confidential project information handled?',
]

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Control the cost. Strengthen the outcome."
        copy="Clear scope, sound measurement, and disciplined reporting—tailored to the decisions your project needs to make."
      />

      {/* Full Service Catalogue */}
      <section className="section service-catalogue">
        <div className="shell">
          <div className="catalogue-heading">
            <span className="eyebrow">Full service catalogue</span>

            <h2>
              Specialist support,
              <br />
              explained in practical
              <br />
              terms.
            </h2>

            
          </div>

          <div className="service-list">
            {services.map(({ id, title, summary, details, icon: Icon }, index) => (
              <article className="service-row" key={id}>
                <div className="icon-tile">
                  <Icon size={19} />
                </div>

                <div className="service-row__content">
                  <span className="eyebrow">
                    Service {String(index + 1).padStart(2, '0')}
                  </span>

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
              available information, and decisions that need to be made.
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
