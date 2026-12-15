import { Award, CheckCircle2 } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";

export default function AboutPage() {
  return (
<>
 <PageHero eyebrow="About the practice" title="Experience that sees the whole project." copy="idependent quantity surveying shaped by site realities, professional standards, and clear commercial advice." />
 <section className="section">
  <div className="shell about-intro">
    <div className="about-portrait"><img src="/images/managing-consultatant.png"
    alt="Managing consultant Oyunleye Deborah Olamide" />
    <span>Oyunleye Deborah Olamide<small>Managing Consultant</small>
    </span>
    </div>
    <div>
      <span className="eyebrow">The Debcost approach</span>
      <h2>Good cost advice protects more than the budget</h2>
      <p>It protects decisions, relationships, and the momentum of a project. 
        Debcost combines disciplined measurment with practical delivery experience
        to make cost information useful at every stage.
      </p>
      <p>Our advice is independent, documented, and proportionate. 
        Whether the brief is an early feasibility study or a complex final account, 
        the goal is the same: reduce uncertainty and improve accountability.</p>
      <div className="mini-proof"><strong>30<small>Years of experience</small></strong>
      <span><CheckCircle2 />Registered practice</span>
      <span><Award />Professional standards</span></div>
    </div>
  </div>
 </section>

 <section className="section section--soft">
  <div className="shell">
    <SectionHeading eyebrow="Credentials & standards" title={<>Qualified.<br />Methodical.<br />Accountable.</>}
    copy="professional judgment supported by continous learning, careful records,
    and an established network of technical collaborators." />
    <div className="credential-grid">
      {[`Registered Quantity Surveyor`, `Quantity Surveyors Registration Board`, `Nigerian Institute of Quantity Suveyors`,
        `Etical & transparent report`
      ].map((item) => <article key={item}><Award />
      <h3>{item}</h3><p>Professional discipline applied to every instruction.</p></article>)}  
    </div>
  </div>
 </section>

 <section className="section">
  <div className="shell">
    <SectionHeading eyebrow="Working relationahips" title={<>A practice shaped on site<br /> and at the table.</>} />
    <div className="timeline">
      {[
        ['1995-2003', 'Facilities & maintainance manager', 'Built on operational understanding of occupied buildings and whole-life cost.'],
        ['2003-2010', 'Quantity surveyor', 'Developed measurement,tendering, valuation, and final-account expertise.'],
        ['2010-2017', 'Managing consultant', 'Led multi-disciplinary advice across residential and institutional projects.'],
        ['2017-Today', 'Debcost Nigeria', 'Idependent commercial guidiance from early tjrough completion.'],
       ].map(([year, title, copy]) => <article key={year}><span>{year}</span><h3>{title}</h3><p>{copy}</p></article>)}
 </div>
</div>
 </section>
     </>
  );
}