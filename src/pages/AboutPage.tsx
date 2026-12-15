
import { Award, CheckCircle2 } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the practice"
        title="Experience that sees the whole project."
        copy="Independent quantity surveying shaped by site realities, professional standards, and clear commercial advice."
        image="/images/consultancy-hero.png"
      />

      {/* Managing Consultant */}
      <section className="section">
        <div className="shell about-intro">
          <div className="about-portrait">
            <img
              src="/images/managing-consultant.jpg"
              alt="Managing consultant Oyunleye Deborah Olamide"
            />
            <span>
              Oyunleye Deborah Olamide
              <small>Managing Consultant</small>
            </span>
          </div>

          <div>
            <span className="eyebrow">The Debcost approach</span>
            <h2>Good cost advice protects more than the budget</h2>

            <p>
              It protects decisions, relationships, and the momentum of a
              project. Debcost combines disciplined measurement with practical
              delivery experience to make cost information useful at every
              stage.
            </p>

            <p>
              Our advice is independent, documented, and proportionate.
              Whether the brief is an early feasibility study or a complex
              final account, the goal is the same: reduce uncertainty and
              improve accountability.
            </p>

            <div className="mini-proof">
              <strong>
                30
                <small>Years of experience</small>
              </strong>

              <span>
                <CheckCircle2 />
                Registered practice
              </span>

              <span>
                <Award />
                Professional standards
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Standards */}
      
<section className="section section--soft">
  <div className="shell credentials-layout">
    <div className="credentials-heading">
      <span className="eyebrow">Credentials &amp; standards</span>
      <h2>
        Qualified.
        <br />
        Methodical.
        <br />
        Accountable.
      </h2>
      <p>
        Professional judgment supported by continuous learning,
        careful records, and an established network of technical
        collaborators.
      </p>
    </div>

    <div className="credentials-content">
      <div className="certificate-feature">
        <img
          src="/images/certificate.jpeg"
          alt="Debcost professional certification"
        />
        <div>
          <span className="eyebrow">Professional qualification</span>
          <h3>Fully Registered Quantity Surveyor</h3>
          <p>
            Professional credentials supporting independent
            quantity surveying practice.
          </p>
        </div>
      </div>

      <div className="credential-details">
        <p>Registered Quantity Surveyor</p>
        <p>Quantity Surveyors Registration Board</p>
        <p>Nigerian Institute of Quantity Surveyors</p>
        <p>Professional ethics and standards</p>
        <p>Continuous professional development</p>
        <p>Independent commercial advice</p>
      </div>
    </div>
  </div>
</section>


      {/* Professional Experience */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Working relationships"
            title={
              <>
                A practice shaped on site
                <br />
                and at the table.
              </>
            }
          />

          <div className="timeline">
            {[
              [
                "1995–2003",
                "Facilities & Maintenance Manager",
                "Built on operational understanding of occupied buildings and whole-life cost.",
              ],
              [
                "2003–2010",
                "Quantity Surveyor",
                "Developed measurement, tendering, valuation, and final-account expertise.",
              ],
              [
                "2010–2017",
                "Managing Consultant",
                "Led multi-disciplinary advice across residential and institutional projects.",
              ],
              [
                "2017–Today",
                "Debcost Nigeria",
                "Independent commercial guidance from early planning through completion.",
              ],
            ].map(([year, title, copy]) => (
              <article key={year}>
                <span>{year}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
