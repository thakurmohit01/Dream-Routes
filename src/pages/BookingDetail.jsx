import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { cancelBooking, cancellationFee, getBooking } from '../api.js';
import { COMPANY, formatINR } from '../data.js';

export default function BookingDetail() {
  const { id } = useParams();
  const location = useLocation();
  const justConfirmed = Boolean(location.state?.confirmed);

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showCancelPreview, setShowCancelPreview] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    getBooking(id)
      .then((data) => {
        if (!active) return;
        setBooking(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Could not load booking details.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  async function handleConfirmCancel() {
    if (!booking) return;
    setCancelling(true);
    setCancelError('');

    try {
      const updated = await cancelBooking(booking.id);
      setBooking(updated);
      setShowCancelPreview(false);
    } catch (err) {
      setCancelError(
        err.message || 'Could not cancel this booking. Please try again.'
      );
    } finally {
      setCancelling(false);
    }
  }

  if (loading) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Booking details</h1>
            <p>Fetching your itinerary and payment summary…</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="state-box" aria-live="polite">
              <p className="muted" style={{ marginBottom: 0 }}>
                Loading booking {id}…
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (error || !booking) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Booking not found</h1>
            <p>{error || 'We could not find this booking on this device.'}</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="state-box">
              <h2>Check your Booking ID</h2>
              <p className="muted">
                Demo bookings are stored only in this browser. Go to My bookings
                to look up an existing booking or create a new one.
              </p>
              <Link to="/my-bookings" className="btn">
                Go to My bookings
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const isCancelled = booking.status === 'cancelled';
  const refundPreview = !isCancelled ? cancellationFee(booking) : null;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>
            {justConfirmed && !isCancelled
              ? 'Booking confirmed'
              : isCancelled
              ? 'Booking cancelled'
              : 'Booking summary'}
          </h1>
          <p>
            Booking ID: <strong>{booking.id}</strong> • {booking.packageTitle} (
            {booking.days} days / {booking.nights} nights)
          </p>
          <div className="page-header-meta">
            <span className="header-pill">Status: {booking.status.toUpperCase()}</span>
            <span className="header-pill">Ref: {booking.paymentRef}</span>
            <span className="header-pill">Travel date: {booking.travelDate}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {justConfirmed && !isCancelled && (
            <div className="notice notice-success no-print" role="status">
              <strong>You’re all set, {booking.leadName}!</strong> Save your
              Booking ID <strong>{booking.id}</strong>. You can print or save
              this page as a PDF for your records. (Demo booking — no real
              payment was charged.)
            </div>
          )}

          {isCancelled && booking.cancellation && (
            <div className="notice notice-danger" role="status">
              <strong>This booking was cancelled.</strong> Applied policy:{' '}
              {booking.cancellation.slabLabel} ({booking.cancellation.feePercent}
              % fee = {formatINR(booking.cancellation.feeAmount)}). Estimated
              refund:{' '}
              <strong>{formatINR(booking.cancellation.refundAmount)}</strong>.
            </div>
          )}

          <div className="detail-layout">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card-flat">
                <h2>Trip summary</h2>
                <div className="table-wrap">
                  <table>
                    <tbody>
                      <tr>
                        <th>Booking ID</th>
                        <td>
                          <strong>{booking.id}</strong>
                        </td>
                      </tr>
                      <tr>
                        <th>Package</th>
                        <td>
                          {booking.packageTitle} ({booking.days} days /{' '}
                          {booking.nights} nights)
                        </td>
                      </tr>
                      <tr>
                        <th>Travel date</th>
                        <td>{booking.travelDate}</td>
                      </tr>
                      <tr>
                        <th>Hotel category</th>
                        <td>
                          <strong>{booking.categoryName}</strong> —{' '}
                          {booking.hotelsSummary}
                        </td>
                      </tr>
                      <tr>
                        <th>Travellers</th>
                        <td>
                          {booking.adults} adult
                          {booking.adults > 1 ? 's' : ''}
                          {booking.children6to12 > 0
                            ? `, ${booking.children6to12} child${
                                booking.children6to12 > 1 ? 'ren' : ''
                              } (6–12 yrs)`
                            : ''}
                          {booking.under6 > 0
                            ? `, ${booking.under6} child${
                                booking.under6 > 1 ? 'ren' : ''
                              } (under 6)`
                            : ''}
                        </td>
                      </tr>
                      <tr>
                        <th>Rooms</th>
                        <td>{booking.rooms}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card-flat">
                <h2>Lead traveller</h2>
                <div className="table-wrap">
                  <table>
                    <tbody>
                      <tr>
                        <th>Name</th>
                        <td>{booking.leadName}</td>
                      </tr>
                      <tr>
                        <th>Phone</th>
                        <td>+91 {booking.phone}</td>
                      </tr>
                      <tr>
                        <th>Email</th>
                        <td>{booking.email}</td>
                      </tr>
                      {booking.specialRequests && (
                        <tr>
                          <th>Special requests</th>
                          <td>{booking.specialRequests}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card-flat">
                <h2>Need help with your trip?</h2>
                <p style={{ marginBottom: 0 }}>
                  Contact <strong>{COMPANY.name}</strong> at{' '}
                  <a href={`tel:+91${COMPANY.phone}`}>+91 {COMPANY.phone}</a> or{' '}
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Quote
                  your Booking ID <strong>{booking.id}</strong>.
                </p>
              </div>
            </div>

            <aside className="sticky-box" aria-label="Payment and booking actions">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  Payment summary
                </span>
                <span
                  className={`status-badge ${
                    isCancelled ? 'status-cancelled' : 'status-confirmed'
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <ul className="summary-list">
                <li className="summary-row">
                  <span>Total trip cost</span>
                  <strong>{formatINR(booking.totalAmount)}</strong>
                </li>
                <li className="summary-row">
                  <span>
                    Paid ({booking.paymentMethod} •{' '}
                    {booking.paymentOption === 'full' ? 'Full' : '30% advance'})
                  </span>
                  <strong>{formatINR(booking.amountPaid)}</strong>
                </li>
                <li className="summary-row">
                  <span>Payment reference</span>
                  <strong>{booking.paymentRef}</strong>
                </li>
              </ul>

              <hr className="summary-divider" />

              <div className="summary-row summary-total">
                <span>Balance due</span>
                <span
                  style={{
                    color:
                      booking.balanceDue > 0 ? 'var(--primary)' : 'var(--ink)',
                  }}
                >
                  {formatINR(booking.balanceDue)}
                </span>
              </div>

              <div
                className="no-print"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  marginTop: '1.25rem',
                }}
              >
                <button
                  type="button"
                  className="btn btn-block"
                  onClick={() => window.print()}
                >
                  Print / Save as PDF
                </button>

                <Link
                  to="/my-bookings"
                  className="btn btn-secondary btn-block btn-sm"
                >
                  Back to My bookings
                </Link>

                {!isCancelled && !showCancelPreview && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-block btn-sm"
                    style={{
                      borderColor: 'var(--danger)',
                      color: 'var(--danger)',
                    }}
                    onClick={() => setShowCancelPreview(true)}
                  >
                    Cancel booking
                  </button>
                )}
              </div>

              {!isCancelled && showCancelPreview && refundPreview && (
                <div
                  className="notice notice-danger no-print"
                  style={{ marginTop: '1rem', marginBottom: 0 }}
                >
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>
                    Cancellation refund preview
                  </h3>
                  <p style={{ fontSize: '0.86rem', marginBottom: '0.6rem' }}>
                    <strong>{Math.max(0, refundPreview.daysBefore)} days</strong>{' '}
                    before travel ({refundPreview.slabLabel}).
                  </p>
                  <ul className="summary-list" style={{ marginBottom: '0.85rem' }}>
                    <li className="summary-row">
                      <span>Amount paid</span>
                      <strong>{formatINR(refundPreview.amountPaid)}</strong>
                    </li>
                    <li className="summary-row">
                      <span>
                        Cancellation fee ({refundPreview.feePercent}% of total)
                      </span>
                      <strong>{formatINR(refundPreview.feeAmount)}</strong>
                    </li>
                    <li className="summary-row">
                      <span>Estimated refund</span>
                      <strong>
                        {refundPreview.noRefund
                          ? '₹0 (No refund)'
                          : formatINR(refundPreview.refundAmount)}
                      </strong>
                    </li>
                  </ul>

                  {cancelError && (
                    <p className="field-error" role="alert">
                      {cancelError}
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      disabled={cancelling}
                      onClick={handleConfirmCancel}
                    >
                      {cancelling ? 'Cancelling…' : 'Confirm cancel'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={cancelling}
                      onClick={() => setShowCancelPreview(false)}
                    >
                      Keep booking
                    </button>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
