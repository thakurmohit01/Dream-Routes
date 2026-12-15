import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createBooking, quote } from '../api.js';
import { formatINR, getPackageBySlug } from '../data.js';

function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const STEPS = [
  { num: 1, label: 'Trip' },
  { num: 2, label: 'Travellers' },
  { num: 3, label: 'Pay' },
];

const PAYMENT_METHODS = [
  {
    id: 'UPI',
    title: 'UPI',
    desc: 'Instant simulated UPI confirmation (no UPI ID needed in demo).',
  },
  {
    id: 'Card',
    title: 'Card',
    desc: 'Simulated card approval (we never ask for card numbers in demo).',
  },
  {
    id: 'Net banking',
    title: 'Net banking',
    desc: 'Simulated bank transfer confirmation for demo bookings.',
  },
];

export default function Book() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pkg = getPackageBySlug(slug);
  const minDate = useMemo(() => getTomorrowISO(), []);

  const [step, setStep] = useState(1);

  // Step 1: Trip state
  const [categoryId, setCategoryId] = useState('deluxe');
  const [travelDate, setTravelDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  });
  const [adults, setAdults] = useState(2);
  const [children6to12, setChildren6to12] = useState(0);
  const [under6, setUnder6] = useState(0);
  const [rooms, setRooms] = useState(1);

  // Step 2: Travellers state
  const [leadName, setLeadName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Step 3: Payment state
  const [paymentOption, setPaymentOption] = useState('advance');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  // Quote & submission state
  const [liveQuote, setLiveQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState('');

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!pkg) return;
    let active = true;
    setQuoteLoading(true);
    setQuoteError('');

    quote({
      slug: pkg.slug,
      categoryId,
      adults,
      children6to12,
      under6,
      rooms,
    })
      .then((res) => {
        if (!active) return;
        setLiveQuote(res);
        setQuoteLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setQuoteError(err.message || 'Could not calculate price. Please try again.');
        setQuoteLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pkg, categoryId, adults, children6to12, under6, rooms]);

  if (!pkg) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Package not found</h1>
            <p>
              We could not find a package to book for &ldquo;{slug}&rdquo;.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="state-box">
              <h2>Choose a package first</h2>
              <p className="muted">
                Pick a package from our list to start your booking.
              </p>
              <Link to="/packages" className="btn">
                See packages
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  function validateStep1() {
    const nextErrors = {};
    if (!travelDate || travelDate < minDate) {
      nextErrors.travelDate = `Choose a travel date on or after ${minDate}.`;
    }
    if (Number(adults) < 1 || Number(adults) > 20) {
      nextErrors.adults = 'Enter between 1 and 20 adults.';
    }
    if (Number(children6to12) < 0 || Number(children6to12) > 20) {
      nextErrors.children6to12 = 'Enter between 0 and 20 children (6 to 12).';
    }
    if (Number(under6) < 0 || Number(under6) > 10) {
      nextErrors.under6 = 'Enter between 0 and 10 children under 6.';
    }
    if (Number(rooms) < 1 || Number(rooms) > 10) {
      nextErrors.rooms = 'Select at least 1 room (up to 10).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function validateStep2() {
    const nextErrors = {};
    if (!leadName.trim() || leadName.trim().length < 2) {
      nextErrors.leadName = 'Enter the lead traveller’s full name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      nextErrors.phone = 'Enter a 10-digit Indian mobile number without spaces or country code.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address (for example, name@example.com).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleNext(e) {
    e.preventDefault();
    setSubmitError('');
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (step === 2 && validateStep2()) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async function handlePay(e) {
    e.preventDefault();
    if (!validateStep1() || !validateStep2()) {
      setSubmitError('Please review your trip and traveller details before paying.');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const booking = await createBooking({
        slug: pkg.slug,
        categoryId,
        travelDate,
        adults: Number(adults),
        children6to12: Number(children6to12),
        under6: Number(under6),
        rooms: Number(rooms),
        leadName: leadName.trim(),
        phone: phone.replace(/\D/g, ''),
        email: email.trim(),
        specialRequests: specialRequests.trim(),
        paymentOption,
        paymentMethod,
      });

      navigate(`/my-bookings/${booking.id}`, {
        state: { confirmed: true },
      });
    } catch (err) {
      setSubmitError(
        err.message || 'Payment simulation failed. Please check your details and try again.'
      );
      setSubmitting(false);
    }
  }

  const payableAmount = liveQuote
    ? paymentOption === 'full'
      ? liveQuote.totalAmount
      : liveQuote.advanceAmount
    : 0;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Book {pkg.title}</h1>
          <p>
            {pkg.days} days / {pkg.nights} nights • {pkg.routeSummary}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ol className="stepper" aria-label="Booking progress">
            {STEPS.map((item) => {
              const isActive = step === item.num;
              const isDone = step > item.num;
              return (
                <li
                  key={item.num}
                  className={`step-item ${isDone ? 'done' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className="step-num" aria-hidden="true">
                    {isDone ? '✓' : item.num}
                  </span>
                  <span>
                    {item.num}. {item.label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="detail-layout">
            <div className="card">
              {step === 1 && (
                <form onSubmit={handleNext} noValidate>
                  <h2>1. Trip details</h2>
                  <p className="muted">
                    Choose your hotel category, travel date, and group size.
                  </p>

                  <fieldset
                    style={{ border: 0, padding: 0, margin: '0 0 1.25rem' }}
                  >
                    <legend className="field-label" style={{ marginBottom: '0.6rem' }}>
                      Room category
                    </legend>
                    <div className="radio-cards">
                      {pkg.categories.map((cat) => (
                        <label
                          key={cat.id}
                          className={`radio-card ${
                            categoryId === cat.id ? 'selected' : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="categoryId"
                            value={cat.id}
                            checked={categoryId === cat.id}
                            onChange={() => setCategoryId(cat.id)}
                          />
                          <span className="radio-card-title">{cat.name}</span>
                          <span className="radio-card-price">
                            {formatINR(cat.pricePerPerson)}
                            <span
                              style={{
                                fontSize: '0.75rem',
                                fontWeight: 500,
                                color: 'var(--muted)',
                              }}
                            >
                              {' '}
                              / person
                            </span>
                          </span>
                          <span className="radio-card-desc">
                            {cat.hotelsSummary}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="travelDate">Travel date</label>
                      <input
                        id="travelDate"
                        type="date"
                        min={minDate}
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        required
                      />
                      <span className="field-hint">
                        Earliest departure: tomorrow ({minDate})
                      </span>
                      {errors.travelDate && (
                        <span className="field-error" role="alert">
                          {errors.travelDate}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="rooms">Rooms</label>
                      <input
                        id="rooms"
                        type="number"
                        min={1}
                        max={10}
                        value={rooms}
                        onChange={(e) => setRooms(e.target.value)}
                        required
                      />
                      <span className="field-hint">
                        2–3 adults comfortably share one room
                      </span>
                      {errors.rooms && (
                        <span className="field-error" role="alert">
                          {errors.rooms}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="adults">Adults (13+ yrs)</label>
                      <input
                        id="adults"
                        type="number"
                        min={1}
                        max={20}
                        value={adults}
                        onChange={(e) => setAdults(e.target.value)}
                        required
                      />
                      {errors.adults && (
                        <span className="field-error" role="alert">
                          {errors.adults}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="children6to12">Children (6 to 12 yrs)</label>
                      <input
                        id="children6to12"
                        type="number"
                        min={0}
                        max={20}
                        value={children6to12}
                        onChange={(e) => setChildren6to12(e.target.value)}
                      />
                      <span className="field-hint">Charged at 75% of adult rate</span>
                      {errors.children6to12 && (
                        <span className="field-error" role="alert">
                          {errors.children6to12}
                        </span>
                      )}
                    </div>

                    <div className="field field-full">
                      <label htmlFor="under6">Children under 6 yrs</label>
                      <input
                        id="under6"
                        type="number"
                        min={0}
                        max={10}
                        value={under6}
                        onChange={(e) => setUnder6(e.target.value)}
                      />
                      <span className="field-hint">
                        Stay free in parents’ room
                      </span>
                      {errors.under6 && (
                        <span className="field-error" role="alert">
                          {errors.under6}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                    <button type="submit" className="btn">
                      Continue to Travellers
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleNext} noValidate>
                  <h2>2. Traveller details</h2>
                  <p className="muted">
                    Enter the lead traveller’s contact details. You will use your
                    phone number to look up your booking later.
                  </p>

                  <div className="form-grid">
                    <div className="field field-full">
                      <label htmlFor="leadName">Lead traveller name</label>
                      <input
                        id="leadName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Aarav Sharma"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        required
                      />
                      {errors.leadName && (
                        <span className="field-error" role="alert">
                          {errors.leadName}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="phone">10-digit mobile number</label>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder="e.g. 9876543210"
                        maxLength={10}
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        required
                      />
                      <span className="field-hint">
                        Used for trip updates and booking lookup
                      </span>
                      {errors.phone && (
                        <span className="field-error" role="alert">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="email">Email address</label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="e.g. aarav@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      {errors.email && (
                        <span className="field-error" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="field field-full">
                      <label htmlFor="specialRequests">
                        Special requests (optional)
                      </label>
                      <textarea
                        id="specialRequests"
                        placeholder="Pick-up point in Delhi, vegetarian meals, elderly travellers, etc."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      marginTop: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setErrors({});
                        setStep(1);
                      }}
                    >
                      Back to Trip
                    </button>
                    <button type="submit" className="btn">
                      Continue to Pay
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <form onSubmit={handlePay} noValidate>
                  <h2>3. Confirm &amp; pay</h2>

                  <div className="notice notice-demo" role="note">
                    <strong>Demo mode, no real payment.</strong> This is a client
                    preview. No real money is charged, and we never ask for card
                    numbers or banking passwords.
                  </div>

                  {/* TODO(payment-policy): Confirm advance vs token rules with client */}
                  <fieldset
                    style={{ border: 0, padding: 0, margin: '0 0 1.25rem' }}
                  >
                    <legend className="field-label" style={{ marginBottom: '0.6rem' }}>
                      Choose how much to pay now
                    </legend>
                    <div className="radio-cards radio-cards-2">
                      <label
                        className={`radio-card ${
                          paymentOption === 'advance' ? 'selected' : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentOption"
                          value="advance"
                          checked={paymentOption === 'advance'}
                          onChange={() => setPaymentOption('advance')}
                        />
                        <span className="radio-card-title">
                          Pay 30% advance
                        </span>
                        <span className="radio-card-price">
                          {liveQuote ? formatINR(liveQuote.advanceAmount) : '—'}
                        </span>
                        <span className="radio-card-desc">
                          Remaining{' '}
                          {liveQuote
                            ? formatINR(liveQuote.balanceOnAdvance)
                            : '—'}{' '}
                          payable before travel.
                        </span>
                      </label>

                      <label
                        className={`radio-card ${
                          paymentOption === 'full' ? 'selected' : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentOption"
                          value="full"
                          checked={paymentOption === 'full'}
                          onChange={() => setPaymentOption('full')}
                        />
                        <span className="radio-card-title">Pay in full</span>
                        <span className="radio-card-price">
                          {liveQuote ? formatINR(liveQuote.totalAmount) : '—'}
                        </span>
                        <span className="radio-card-desc">
                          Zero balance due at check-in.
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <fieldset
                    style={{ border: 0, padding: 0, margin: '0 0 1.25rem' }}
                  >
                    <legend className="field-label" style={{ marginBottom: '0.6rem' }}>
                      Payment method (simulated)
                    </legend>
                    <div className="radio-cards">
                      {PAYMENT_METHODS.map((method) => (
                        <label
                          key={method.id}
                          className={`radio-card ${
                            paymentMethod === method.id ? 'selected' : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={paymentMethod === method.id}
                            onChange={() => setPaymentMethod(method.id)}
                          />
                          <span className="radio-card-title">{method.title}</span>
                          <span className="radio-card-desc">{method.desc}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {submitError && (
                    <div className="notice notice-danger" role="alert">
                      {submitError}
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      marginTop: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled={submitting}
                      onClick={() => {
                        setSubmitError('');
                        setStep(2);
                      }}
                    >
                      Back to Travellers
                    </button>
                    <button
                      type="submit"
                      className="btn"
                      disabled={submitting || quoteLoading || !liveQuote}
                    >
                      {submitting
                        ? 'Processing payment…'
                        : `Pay ${formatINR(payableAmount)}`}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Live Price Summary Sidebar */}
            <aside className="sticky-box" aria-label="Live price summary">
              <span className="eyebrow">Live price summary</span>
              <h3 style={{ marginBottom: '0.25rem' }}>{pkg.title}</h3>
              <p className="muted" style={{ fontSize: '0.86rem' }}>
                {pkg.days} days / {pkg.nights} nights • {travelDate || 'Pick date'}
              </p>

              {quoteLoading && (
                <p className="muted" aria-live="polite">
                  Calculating quote…
                </p>
              )}

              {quoteError && (
                <div className="notice notice-danger" role="alert">
                  {quoteError}
                </div>
              )}

              {!quoteLoading && liveQuote && (
                <>
                  <ul className="summary-list">
                    <li className="summary-row">
                      <span>Category</span>
                      <strong>{liveQuote.categoryName}</strong>
                    </li>
                    <li className="summary-row">
                      <span>Rooms</span>
                      <strong>{liveQuote.rooms}</strong>
                    </li>
                    <li className="summary-row">
                      <span>
                        {liveQuote.adults} adult
                        {liveQuote.adults > 1 ? 's' : ''} ×{' '}
                        {formatINR(liveQuote.adultRate)}
                      </span>
                      <strong>{formatINR(liveQuote.adultsTotal)}</strong>
                    </li>
                    {liveQuote.children6to12 > 0 && (
                      <li className="summary-row">
                        <span>
                          {liveQuote.children6to12} child
                          {liveQuote.children6to12 > 1 ? 'ren' : ''} (6–12) ×{' '}
                          {formatINR(liveQuote.childRate)}
                        </span>
                        <strong>{formatINR(liveQuote.childrenTotal)}</strong>
                      </li>
                    )}
                    {liveQuote.under6 > 0 && (
                      <li className="summary-row">
                        <span>
                          {liveQuote.under6} child
                          {liveQuote.under6 > 1 ? 'ren' : ''} (under 6)
                        </span>
                        <strong>Free</strong>
                      </li>
                    )}
                  </ul>

                  <hr className="summary-divider" />

                  <div className="summary-row summary-total">
                    <span>Total trip cost</span>
                    <span>{formatINR(liveQuote.totalAmount)}</span>
                  </div>

                  <ul
                    className="summary-list"
                    style={{ marginTop: '0.75rem' }}
                  >
                    <li className="summary-row">
                      <span className="muted">
                        {paymentOption === 'full'
                          ? 'Paying now (100%)'
                          : `Paying now (${liveQuote.advancePercent}% advance)`}
                      </span>
                      <strong style={{ color: 'var(--primary)' }}>
                        {formatINR(payableAmount)}
                      </strong>
                    </li>
                    <li className="summary-row">
                      <span className="muted">Balance due later</span>
                      <strong>
                        {formatINR(
                          Math.max(0, liveQuote.totalAmount - payableAmount)
                        )}
                      </strong>
                    </li>
                  </ul>

                  <p
                    className="muted"
                    style={{
                      fontSize: '0.78rem',
                      marginTop: '1rem',
                      marginBottom: 0,
                    }}
                  >
                    Demo prices for client preview. Hotels: {liveQuote.hotelsSummary}
                  </p>
                </>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
