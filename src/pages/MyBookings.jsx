import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listBookings, lookupBooking } from '../api.js';
import { PACKAGES, formatINR } from '../data.js';

const DEFAULT_SLUG = PACKAGES[0].slug;

export default function MyBookings() {
  const navigate = useNavigate();

  // Lookup form state
  const [bookingId, setBookingId] = useState('');
  const [phone, setPhone] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');

  // Device bookings state
  const [bookings, setBookings] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState('');

  useEffect(() => {
    let active = true;
    setListLoading(true);
    setListError('');

    listBookings()
      .then((items) => {
        if (!active) return;
        setBookings(items);
        setListLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setListError(
          err.message || 'Could not load bookings on this device. Please refresh.'
        );
        setListLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleLookup(e) {
    e.preventDefault();
    setLookupError('');

    const cleanId = bookingId.trim().toUpperCase();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!cleanId) {
      setLookupError('Enter your Booking ID (for example, DR-A1B2C3).');
      return;
    }
    if (cleanPhone.length !== 10) {
      setLookupError('Enter the 10-digit phone number used while booking.');
      return;
    }

    setLookupLoading(true);
    try {
      const found = await lookupBooking(cleanId, cleanPhone);
      navigate(`/my-bookings/${found.id}`);
    } catch (err) {
      setLookupError(err.message || 'Could not find a matching booking.');
      setLookupLoading(false);
    }
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>My bookings</h1>
          <p>
            Look up your trip using your Booking ID and mobile number, or open
            any booking made on this device.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ marginBottom: '2.5rem' }}>
            <h2>Find a booking</h2>
            <p className="muted">
              Enter your booking reference (starts with DR-) and the 10-digit
              phone number entered during checkout.
            </p>

            <form onSubmit={handleLookup} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="lookup-id">Booking ID</label>
                  <input
                    id="lookup-id"
                    type="text"
                    placeholder="e.g. DR-8K4P2M"
                    value={bookingId}
                    onChange={(e) => setBookingId(e.target.value.toUpperCase())}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="lookup-phone">10-digit phone number</label>
                  <input
                    id="lookup-phone"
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
                </div>
              </div>

              {lookupError && (
                <div className="notice notice-danger" role="alert">
                  {lookupError}
                </div>
              )}

              <button type="submit" className="btn" disabled={lookupLoading}>
                {lookupLoading ? 'Searching…' : 'Find booking'}
              </button>
            </form>
          </div>

          <section aria-labelledby="device-bookings-heading">
            <span className="eyebrow">Saved on this device</span>
            <h2 id="device-bookings-heading">Recent demo bookings</h2>

            {listLoading && (
              <div className="state-box" aria-live="polite">
                <p className="muted" style={{ marginBottom: 0 }}>
                  Loading your bookings…
                </p>
              </div>
            )}

            {!listLoading && listError && (
              <div className="notice notice-danger" role="alert">
                {listError}
              </div>
            )}

            {!listLoading && !listError && bookings.length === 0 && (
              <div className="state-box">
                <h3>No bookings on this device yet</h3>
                <p className="muted">
                  Ready to plan your Himachal road trip? Complete a quick demo
                  booking and it will appear right here.
                </p>
                <Link to={`/book/${DEFAULT_SLUG}`} className="btn">
                  Book Shimla Manali
                </Link>
              </div>
            )}

            {!listLoading && !listError && bookings.length > 0 && (
              <div className="package-list">
                {bookings.map((b) => (
                  <article key={b.id} className="booking-row-card">
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '0.6rem',
                          marginBottom: '0.35rem',
                        }}
                      >
                        <strong>{b.id}</strong>
                        <span
                          className={`status-badge ${
                            b.status === 'cancelled'
                              ? 'status-cancelled'
                              : 'status-confirmed'
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>
                      <h3 style={{ marginBottom: '0.2rem' }}>{b.packageTitle}</h3>
                      <p
                        className="muted"
                        style={{ marginBottom: 0, fontSize: '0.9rem' }}
                      >
                        Travel date: <strong>{b.travelDate}</strong> •{' '}
                        {b.categoryName} • {b.leadName}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '1rem',
                      }}
                    >
                      <div>
                        <div className="price-label">Paid / Total</div>
                        <strong>
                          {formatINR(b.amountPaid)} / {formatINR(b.totalAmount)}
                        </strong>
                      </div>
                      <Link
                        to={`/my-bookings/${b.id}`}
                        className="btn btn-secondary btn-sm"
                      >
                        View details
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}
