
import { useState } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { FormEvent } from "react";
import { PageHero } from "../components/PageHero";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s bring clarity to your project."
        copy="Tell us what you are planning, where the project stands, and what decision you need to make next."
      />

      <section className="section">
        <div className="shell contact-grid">
          <div>
            <span className="eyebrow">Choose a channel</span>
            <h2>Choose the channel that suits you.</h2>
            <p>
              For a useful first conversation, share the project location,
              current stage, approximate size, and the support you need.
            </p>

            <div className="contact-methods">
              <a href="tel:+2348067364403">
                <Phone />
                <span>
                  <strong>Call the practice</strong>
                  +234 806 736 4403
                </span>
              </a>

              <a href="mailto:debbyolamidee@gmail.com">
                <Mail />
                <span>
                  <strong>Send an email</strong>
                  debbyolamidee@gmail.com
                </span>
              </a>

              <a href="https://wa.me/2348067364403">
                <MessageCircle />
                <span>
                  <strong>WhatsApp</strong>
                  Start a direct conversation
                </span>
              </a>

              <div>
                <MapPin />
                <span>
                  <strong>Office address</strong>
                  Phase 4, Kubwa, Abuja
                </span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            {sent ? (
              <div className="success-message">
                <CheckCircle2 />
                <span className="eyebrow">Message received</span>
                <h2>Thank you for the brief.</h2>
                <p>
                  We'll review your note and respond within one business day.
                </p>
                <button
                  className="button button--dark"
                  onClick={() => setSent(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <span className="eyebrow">Tell us what you need</span>

                <div className="form-grid">
                  <label>
                    Full name
                    <input required name="name" placeholder="Your name" />
                  </label>

                  <label>
                    Organisation
                    <input name="organisation" placeholder="Company or client" />
                  </label>

                  <label>
                    Email address
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                    />
                  </label>

                  <label>
                    Phone number
                    <input name="phone" placeholder="+234" />
                  </label>

                  <label className="full">
                    Service needed
                    <select name="service" defaultValue="">
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Cost planning & control</option>
                      <option>Bills of quantities</option>
                      <option>Valuation</option>
                      <option>Contract administration</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label className="full">
                    Project brief
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Project location, stage, size, and the decision you need to make..."
                    />
                  </label>
                </div>

                <button className="button button--primary" type="submit">
                  Send project brief <span>→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
