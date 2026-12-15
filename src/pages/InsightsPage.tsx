
import { ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { insights } from '../data/site'

export function InsightsPage() {
  const [params, setParams] = useSearchParams()
  const [selected, setSelected] = useState(params.get('article') ?? insights[0].id)
  const active = insights.find((article) => article.id === selected) ?? insights[0]

  useEffect(() => {
    const requested = params.get('article')
    if (requested && insights.some((article) => article.id === requested)) {
      setSelected(requested)
    }
  }, [params])

  function choose(id: string) {
    setSelected(id)
    setParams({ article: id })
  }

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Useful thinking for better project decisions."
        copy="Short, practical notes on cost planning, procurement, valuation, and the commercial questions that shape delivery."
      />

      <section className="section">
        <div className="shell insight-layout">
          <aside>
            <span className="eyebrow">Latest articles</span>
            <h2>Choose an insight to read.</h2>

            {insights.map((article) => (
              <button
                className={
                  active.id === article.id
                    ? 'article-choice active'
                    : 'article-choice'
                }
                onClick={() => choose(article.id)}
                key={article.id}
              >
                <span>{article.category}</span>
                {article.title}
                <ArrowRight size={15} />
              </button>
            ))}
          </aside>

          <article className="article-panel" key={active.id}>
            <div className="article-panel__meta">
              <span>{active.category}</span>
              <span>{active.readTime}</span>
              <button
                onClick={() => setSelected(insights[0].id)}
                aria-label="Close article"
              >
                <X size={17} />
              </button>
            </div>

            <h1>{active.title}</h1>
            <p className="lead">{active.excerpt}</p>

            {active.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            

            <div className="insight-contact">
              <p>
                Need advice for a specific project? A short conversation can
                identify the most useful next step.
              </p>

              <Link to="/contact" className="insight-contact__button">
                Discuss your project <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
