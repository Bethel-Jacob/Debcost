import { ArrowRight, Award, ShieldCheck, Building2, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { insights, sectors, services } from '../data/site'

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__shade" />
        <div className="shell home-hero__content">
          <span className="eyebrow eyebrow--light">Quantity surveying & cost management</span>
          <h1>Cost clarity.<br /><span>Built on experience.</span></h1>
          <p>Three decades of practical insight across budgeting, civil works, valuation, and contract administration—focused on better decisions from concept to completion.</p>
          <div className="button-row">
            <Link className="button button--primary" to="/contact">Request a consultation <ArrowRight size={16} /></Link>
            <a className="button button--ghost-light" href="https://wa.me/2348067364403"><MessageCircle size={16} /> Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="proof-strip">
        <div className="shell proof-grid">
          <div className="proof-stat"><strong>30</strong><span>Years of industry experience</span></div>
          <div><Award /><span>Professional quantity surveying credentials</span></div>
          <div><MapPin /><span>Abuja based, supporting diverse project settings</span></div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Our expertise" title={<>Commercial control at<br />every stage.</>} copy="From the first estimate to the final account, Debcost turns project information into clear commercial decisions." />
          <div className="service-grid">
            {services.map(({ id, number, title, homeSummary, icon: Icon }) => (
              <Link className="service-card" key={id} to={`/services?service=${id}`}>
                <div><span className="icon-tile"><Icon size={19} /></span><span className="card-number">{number}</span></div>
                <h3>{title}</h3>
                <p>{homeSummary}</p>
                <span className="text-link">Explore service <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="shell expertise-layout">
          <div>
            <span className="eyebrow">Why Debcost</span>
            <h2>Judgement<br />grounded in<br />delivery.</h2>
            <p>Strong cost advice is more than arithmetic. It requires context, site awareness, and the discipline to communicate risk early.</p>
            <Link className="button button--dark" to="/about">About the practice <ArrowRight size={15} /></Link>
            <figure className="consultant-card">
              <img src="/images/managing-consultant.jpg" alt="Debcost managing consultant" />
              <figcaption><strong>Oyunleye Deborah Olamide</strong><span>Managing Consultant · Registered Quantity Surveyor</span></figcaption>
            </figure>
          </div>
          <div className="principles-grid">
            {[
              ['01', 'Accuracy with context', 'Measurements and forecasts explained in practical terms.'],
              ['02', 'Commercial accountability', 'Clear records that make project decisions easier to defend.'],
              ['03', 'Whole-project thinking', 'Cost insight connected to procurement, site progress, and operations.'],
              ['04', 'Plain communication', 'Specialist detail translated into useful advice for every stakeholder.'],
            ].map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

     <section className="section">
  <div className="shell">
    <SectionHeading
      eyebrow="Representative experience"
      title={<>Across the built<br />environment.</>}
      copy="Experience spans consultancy, contracting, and institutional settings. Specific project details remain private until publication is approved."
    />

    <div className="sector-grid">
      {sectors.map((sector) => (
        <article key={sector.number}>
          <span>{sector.number}</span>
          <Building2 size={22} strokeWidth={1.5} />
          <h3>{sector.title}</h3>
          <p>{sector.copy}</p>
        </article>
      ))}
    </div>

    <div className="reference-note">
      <div>
        <ShieldCheck size={20} />
        <span>
          <strong>References available on request</strong>
          Client confidentiality matters. Approved project references and testimonials can be shared where appropriate to the enquiry.
        </span>
      </div>
      <Link to="/contact">
        Start a conversation <ArrowRight size={14} />
      </Link>
    </div>
  </div>
</section>

      
      <section className="section section--insights">
        <div className="shell">
          <SectionHeading
            eyebrow="Practical insight"
            title={<>Make the numbers work<br />harder.</>}
            action={
              <Link className="text-link" to="/insights">
                View all insights <ArrowRight size={14} />
              </Link>
            }
          />

          <div className="insight-grid">
            {insights.slice(0, 3).map((article) => (
              <Link
                key={article.id}
                to={`/insights?article=${article.id}`}
                className="insight-card"
              >
                <span className="insight-number">{article.number}</span>
                <div className="meta">
                  {article.category}<i />{article.readTime}
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="text-link">
                  Read insight <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}