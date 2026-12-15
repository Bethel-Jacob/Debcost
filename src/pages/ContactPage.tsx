
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { FormEvent } from "react";

export function ContactPage() {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  return (
    <>
      <section className="section contact-section">
        <div className="shell contact-grid">

          {/* LEFT: CONTACT INFORMATION */}
          <div className="contact-info">
            <span className="eyebrow">Start a conversation</span>

            <h2>Choose the channel that suits you.</h2>

            <p className="contact-intro">
              For the quickest start, share the project type, location,
              current stage and the service you may need.
            </p>

            <div className="contact-methods">

              <a href="tel:+2348067364403" className="contact-method">
                <Phone />
                <span>
                  <strong>Call us</strong>
                  <small>0806 736 4403</small>
                </span>
                <ArrowRight className="contact-method__arrow" />
              </a>

              <a
                href="mailto:debbyolamidee@gmail.com"
                className="contact-method"
              >
                <Mail />
                <span>
                  <strong>Email</strong>
                  <small>debbyolamidee@gmail.com</small>
                </span>
                <ArrowRight className="contact-method__arrow" />
              </a>

              <a
                href="https://wa.me/2348067364403"
                target="_blank"
                rel="noreferrer"
                className="contact-method"
              >
                <MessageCircle />
                <span>
                  <strong>WhatsApp</strong>
                  <small>Start a chat</small>
                </span>
                <ExternalLink className="contact-method__arrow" />
              </a>

              <div className="contact-method">
                <MapPin />
                <span>
                  <strong>Location</strong>
                  <small>Phase 4, Kubwa, Abuja</small>
                </span>
              </div>

            </div>

            <div className="contact-note">
              This release does not send or store form data. Use email,
              phone, or WhatsApp to deliver your enquiry.
            </div>
          </div>

          {/* RIGHT: PROJECT ENQUIRY FORM */}
          <div className="contact-form-wrap">
            <span className="eyebrow">Project enquiry</span>

            <h2>Tell us what you need.</h2>

            <p className="contact-form-intro">
              Fields marked with * are required.
            </p>

            <form className="contact-form" onSubmit={submit}>
              <div className="form-grid">

                <label>
                  Full name <span>*</span>
                  <input
                    required
                    name="name"
                    placeholder="Your full name"
                  />
                </label>

                <label>
                  Organisation
                  <input
                    name="organisation"
                    placeholder="Your organisation"
                  />
                </label>

                <label>
                  Email address <span>*</span>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                  />
                </label>

                <label>
                  Phone / WhatsApp
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+234"
                  />
                </label>

                <label>
                  Service needed <span>*</span>
                  <select required name="service" defaultValue="">
                    <option value="" disabled>
                      Choose a service
                    </option>
                    <option>Cost planning & control</option>
                    <option>Bills of quantities</option>
                    <option>Valuation</option>
                    <option>Contract administration</option>
                    <option>Project management</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  Project type
                  <select name="projectType" defaultValue="">
                    <option value="" disabled>
                      Choose project type
                    </option>
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Industrial</option>
                    <option>Institutional</option>
                    <option>Infrastructure</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="full">
                  Project Location
                  <input
                    name="location"
                    placeholder="Where is the Project Located?"
                  />
                </label>

                <label className="full">
                  Project Summary <span>*</span>
                  <textarea
                    required
                    name="summary"
                    rows={5}
                    placeholder="Briefly describe the project and the decision you need help with."
                  />
                </label>

              </div>

              <label className="contact-consent">
                <input type="checkbox" required />
                <span>
                  I understand this prototype validates my details but
                  does not send or store them. <span>*</span>
                </span>
              </label>

              <button
                className="button button--primary contact-submit"
                type="submit"
              >
                Prepare enquiry <ArrowRight size={16} />
              </button>

              {prepared && (
                <p className="contact-prepared" role="status">
                  <CheckCircle2 size={16} />
                  Your details have been validated. This prototype does
                  not send or store your enquiry. Please use the contact
                  channels provided.
                </p>
              )}

            </form>
          </div>

        </div>
      </section>
    </>
  );
}
