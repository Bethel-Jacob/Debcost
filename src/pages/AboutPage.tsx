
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
           {/* Career Experience */}
      <section className="section career-section">
        <div className="shell">
          <div className="career-heading">
            <span className="eyebrow">Career experience</span>
            <h2>
              A practice shaped on site
              <br />
              and at the table.
            </h2>
          </div>

          <div className="career-list">
            {[
              {
                year: "2008–2009",
                role: "Facilities / Maintenance Manager",
                company: "Lead British International School, Abuja",
                details:
                  "BOQs, project supervision, maintenance, procurement, and campus upkeep.",
              },
              {
                year: "2008",
                role: "Quantity Surveyor",
                company: "SCI Nigeria Limited, Abuja",
                details:
                  "Interim valuations, BOQs, variations, claims, and contract negotiations.",
              },
              {
                year: "2007–2008",
                role: "Managing Consultant",
                company: "Debcost Nigeria Limited, Abuja",
                details:
                  "Bid preparation, contract documentation, and formal execution.",
              },
              {
                year: "2006–2007",
                role: "Consultant Quantity Surveyor",
                company: "Project Cost Limited, Abuja",
                details:
                  "Cost planning, forecasting, valuations, procurement, and site oversight.",
              },
              {
                year: "2004–2006",
                role: "Cost Estimator",
                company: "BQ Consultant, Lagos",
                details:
                  "Tender evaluation and bills of quantities preparation.",
              },
              {
                year: "1996–2003",
                role: "Quantity Surveying & Property Roles",
                company: "Abuja, Lagos & surrounding areas",
                details:
                  "Valuations, maintenance inspections, BOQs, dilapidation schedules, and site supervision.",
              },
            ].map((item) => (
              <article className="career-row" key={item.year + item.role}>
                <span className="career-year">{item.year}</span>

                <div className="career-position">
                  <h3>{item.role}</h3>
                  <span>{item.company}</span>
                </div>

                <p className="career-description">{item.details}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      </>
  );
}
