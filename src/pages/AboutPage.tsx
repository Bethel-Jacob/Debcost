
import { Award } from "lucide-react";
import { PageHero } from "../components/PageHero";

const credentials = [
  {
    id: "01",
    details: "Registered Quantity Surveyor (RQS)",
  },
  {
    id: "02",
    details:
      "Member, Nigerian Institution of Quantity Surveyors (MNIQS)",
  },
  {
    id: "03",
    details: "HND Quantity Surveying, Upper Credit",
  },
  {
    id: "04",
    details: "OND Building and Quantity Surveying",
  },
  {
    id: "05",
    details: "Professional Qualification and Practice",
  },
  {
    id: "06",
    details: "Postgraduate qualifications in education",
  },
];

const careerHistory = [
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
    company: "SCC Nigeria Limited, Abuja",
    details:
      "Interim valuations, BOQs, variations, claims, and contract negotiations.",
  },
  {
    year: "2007–2008",
    role: "Managing Consultant",
    company: "Debcost Nigeria Limited, Abuja",
    details:
      "Board representation for contract documentation and formal execution.",
  },
  {
    year: "2006–2007",
    role: "Consultant Quantity Surveyor",
    company: "Project Cost Limited, Abuja",
    details:
      "Estate cost planning, forecasting, valuations, procurement, and site oversight.",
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
    company: "Abuja, Lagos & Osun State",
    details:
      "Valuations, maintenance inspections, BOQs, dilapidation schedules, and site supervision.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the practice"
        title="Experience that sees the whole project."
        copy="Debcost combines commercial discipline with practical experience across construction, property, facilities, and contract delivery."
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
              <small>Managing Consultant · RQS · MNIQS</small>
            </span>
          </div>

          <div>
            <span className="eyebrow">OUR PERSPECTIVE</span>

            <h2>Good cost advice protects more than the budget.</h2>

            <p>
              Debcost Nigeria Limited is led by Oyunleye Deborah Olamide, a
              registered quantity surveyor and cost-management professional
              with three decades of experience across building and civil
              works, estate valuation, facilities maintenance, and contract
              administration.
            </p>

            <p>
              That breadth brings a practical lens to every instruction. We
              look beyond the immediate calculation to understand procurement,
              programme, site conditions, contractual obligations, and the
              decisions that shape long-term value.
            </p>

            <div className="mini-proof">
              <strong>
                30
                <small>Years of industry experience</small>
              </strong>

              <span>
                <Award />
                Fully registered professional
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Foundation */}
      <section className="section section--soft">
        <div className="shell credentials-layout">
          <div className="credentials-heading">
            <span className="eyebrow">PROFESSIONAL FOUNDATION</span>

            <h2>
              Qualified.
              <br />
              Methodical.
              <br />
              Accountable.
            </h2>

            <p>
              Professional training is reinforced by direct experience in
              consultancy, contracting, institutional operations, and
              property.
            </p>

            <div className="notice">
              <p className="lead">
                Credential wording and dates are subject to final client
                verification before public launch.
              </p>
            </div>
          </div>

          <div className="credentials-content">
            <div className="certificate-feature certificate-card">
              <a
                href="/images/certificate.jpeg"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/images/certificate.jpeg"
                  alt="Debcost professional certification"
                />
                <span>View certificate</span>
              </a>

              <div>
                <span className="eyebrow">Professional registration</span>

                <h3>Fully Registered Quantity Surveyor</h3>

                <p>
                  Registered by the Quantity Surveyors Registration Board of
                  Nigeria in March 2022.
                </p>
              </div>
            </div>

            <div className="credential-details">
              {credentials.map((item) => (
                <div className="credential-item" key={item.id}>
                  <span>{item.id}</span>
                  <p>{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
            {careerHistory.map((item) => (
              <article
                className="career-row"
                key={`${item.year}-${item.role}`}
              >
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
