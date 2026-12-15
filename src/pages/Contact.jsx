import { useState } from 'react';
import { COMPANY } from '../data.js';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Enter your name so our team knows how to address you.';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      nextErrors.phone = 'Enter a 10-digit mobile number.';
    }
    if (!message.trim() || message.trim().length < 5) {
      nextErrors.message = 'Add a short note about your trip or question.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const lines = [
      `Hello ${COMPANY.name}! I have a travel enquiry:`,
      `Name: ${name.trim()}`,
      `Phone: ${cleanPhone}`,
      travelDate ? `Preferred travel date: ${travelDate}` : null,
      travellers ? `Travellers: ${travellers}` : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);

    const url = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    setLastWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Contact us</h1>
          <p>
            Planning a custom Himachal itinerary or have questions about hotels
            and cab pick-up? Send us a quick WhatsApp message.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-layout">
          <div className="card">
            <h2>Send an enquiry on WhatsApp</h2>
            <p className="muted">
              Fill in your details below and we will open WhatsApp with your
              message prefilled to +91 {COMPANY.phone}.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Priya Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  {errors.name && (
                    <span className="field-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-phone">10-digit mobile number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="e.g. 9876543210"
                    maxLength={10}
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    required
                  />
                  {errors.phone && (
                    <span className="field-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-date">
                    Preferred travel date (optional)
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-travellers">
                    Number of travellers
                  </label>
                  <input
                    id="contact-travellers"
                    type="number"
                    min={1}
                    max={30}
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                  />
                </div>

                <div className="field field-full">
                  <label htmlFor="contact-message">Your enquiry</label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell us about your preferred hotel category, pick-up city, or any custom stops in Shimla or Manali."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                  {errors.message && (
                    <span className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              {lastWhatsappUrl && (
                <div className="notice notice-success" role="status">
                  WhatsApp opened in a new tab. If it was blocked by your
                  browser,{' '}
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    click here to open WhatsApp directly
                  </a>
                  .
                </div>
              )}

              <button type="submit" className="btn">
                Continue to WhatsApp
              </button>
            </form>
          </div>

          <aside className="sticky-box" aria-label="Company contact details">
            <span className="eyebrow">Direct contact</span>
            <h3>{COMPANY.name}</h3>
            <p className="muted" style={{ fontSize: '0.92rem' }}>
              {COMPANY.footerLine}
            </p>

            <ul className="summary-list" style={{ marginBottom: '1.25rem' }}>
              <li>
                <strong>Phone / WhatsApp</strong>
                <div>
                  <a href={`tel:+91${COMPANY.phone}`}>+91 {COMPANY.phone}</a>
                </div>
              </li>
              <li>
                <strong>Email</strong>
                <div>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </div>
              </li>
              <li>
                <strong>Website</strong>
                <div>{COMPANY.website}</div>
              </li>
            </ul>

            <hr className="summary-divider" />

            {COMPANY.offices.map((office) => (
              <div key={office.label} style={{ marginBottom: '0.85rem' }}>
                <strong>{office.label}</strong>
                <p
                  className="muted"
                  style={{ fontSize: '0.9rem', marginBottom: 0 }}
                >
                  {office.address}
                </p>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
