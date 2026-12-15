import { ChevronDown, Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/site'

export function ServicesPage() {
  const [params] = useSearchParams()
  const [active, setActive] = useState(params.get('service') ?? services[0].id)

  useEffect(() => {
    const requested = params.get('service')
    if (requested && services.some((service) => service.id === requested)) setActive(requested)
  }, [params])

  return (
    <>
      <PageHero eyebrow="Services" title="Control the cost. Strengthen the outcome." copy="Specialist quantity surveying support, explained in practical terms and scaled to the decisions your project needs." />
      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="What we do" title={<>Specialist support,<br />explained in practical terms.</>} />
          <div className="service-list">
            {services.map(({ id, number, title, summary, details, icon: Icon }) => {
              const isOpen = active === id
              return (
                <article className={isOpen ? 'service-row service-row--open' : 'service-row'} key={id}>
                  <button onClick={() => setActive(isOpen ? '' : id)} aria-expanded={isOpen}>
                    <span className="icon-tile"><Icon size={20} /></span><span className="card-number">{number}</span>
                    <span><strong>{title}</strong><small>{summary}</small></span>
                    <ChevronDown className="chevron" />
                  </button>
                  {isOpen && <div className="service-row__details"><p>Typical support includes:</p><ul>{details.map((detail) => <li key={detail}><Check size={15} />{detail}</li>)}</ul></div>}
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="shell">
          <SectionHeading eyebrow="How we work" title={<>A clear route from brief<br />to delivery.</>} />
          <div className="process-grid">
            {[
              ['01', 'Define', 'Confirm the decision, scope, available information, and required level of certainty.'],
              ['02', 'Measure', 'Build an evidence-based picture of quantities, cost, progress, and risk.'],
              ['03', 'Advise', 'Present options clearly, with assumptions and commercial consequences visible.'],
              ['04', 'Monitor', 'Keep the position current as the design, procurement, and construction evolve.'],
            ].map(([n, title, copy]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>
    </>
  )
}
