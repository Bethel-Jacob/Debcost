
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
import { PageHero } from "../components/PageHero";

export function ContactPage() {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  return (
    <>
    <PageHero eyebrow="Contact" title="Let's bring clarity to your project."
    copy="Tell us what you are planning, where the project stands,
    and the commercial question you need to answer" />
    <section className="section contact-section">
      <div className="shell contact-grid">

        {/* LEFT: CONTACT CHANNELS */}
        <div className="contact-info">
          <span className="eyebrow">Start a conversation</span>

          <h2>Choose the channel that suits you.</h2>

          <p className="contact-intro">
            For the quickest start, share the project type, location,
            current stage, and the service you need.
          </p>

          <div className="contact-methods">

            <a href="tel:+2348067364403" className="contact-method">
              <Phone className="contact-method__icon" />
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
              <Mail className="contact-method__icon" />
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
              <MessageCircle className="contact-method__icon" />
              <span>
                <strong>WhatsApp</strong>
                <small>Start a chat</small>
              </span>
              <ExternalLink className="contact-method__arrow" />
            </a>

            <div className="contact-method">
              <MapPin className="contact-method__icon" />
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

        {/* RIGHT: PROJECT ENQUIRY */}
        <div className="contact-form-wrap">
          <span className="eyebrow">Project enquiry</span>

          <h2>Tell us what you need.</h2>

          <p className="contact-form-intro">
            Fields marked with * are required.
          </p>

          <form className="contact-form" onSubmit={submit}>
           
<div className="form-grid">
  <label className="form-field form-field--name">
    Full name <span>*</span>
    <input required name="name" />
  </label>

  <label className="form-field form-field--organisation">
    Organisation
    <input name="organisation" />
  </label>

  <label className="form-field form-field--email">
    Email address <span>*</span>
    <input required type="email" name="email" />
  </label>

  <label className="form-field form-field--phone">
    Phone / WhatsApp
    <input name="phone" type="tel" />
  </label>

  <label className="form-field form-field--service">
    Service needed <span>*</span>
    <select required name="service" defaultValue="">
      <option value="" disabled>Choose a service</option>
      <option>Cost planning & control</option>
      <option>Bills of quantities</option>
      <option>Valuation</option>
      <option>Contract administration</option>
      <option>Project management</option>
      <option>Other</option>
    </select>
  </label>

  <label className="form-field form-field--project">
    Project type
    <select name="projectType" defaultValue="">
      <option value="" disabled>Choose project type</option>
      <option>Residential</option>
      <option>Commercial</option>
      <option>Industrial</option>
      <option>Institutional</option>
      <option>Infrastructure</option>
      <option>Other</option>
    </select>
  </label>

  <label className="form-field form-field--location">
    Project location
    <input name="location" />
  </label>

  <label className="form-field form-field--summary">
    Project summary <span>*</span>
    <textarea
      required
      name="summary"
      rows={5}
      placeholder="Project stage, approximate size, and the decision you need help with."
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
