import { Link } from 'react-router-dom'

export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <section className="page-hero">
      <div className="shell page-hero__grid">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <div>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>
        <Link to="/contact">Start a conversation <span>→</span></Link>
      </div>
    </section>
  )
}
