import { Link, useParams } from 'react-router-dom';
import {
  CANCELLATION_SLABS,
  COMPANY,
  formatINR,
  getPackageBySlug,
} from '../data.js';

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Package not found</h1>
            <p>
              We could not find a tour matching &ldquo;{slug}&rdquo;. Browse our
              available Himachal packages below.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="state-box">
              <h2>Explore our tours</h2>
              <p className="muted">
                Head back to the packages list to view available itineraries.
              </p>
              <Link to="/packages" className="btn">
                View all packages
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const startingPrice = Math.min(
    ...pkg.categories.map((cat) => cat.pricePerPerson)
  );

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{pkg.title}</h1>
          <p>{pkg.summary}</p>
          <div className="page-header-meta">
            <span className="header-pill">
              {pkg.days} Days / {pkg.nights} Nights
            </span>
            <span className="header-pill">{pkg.routeSummary}</span>
            <span className="header-pill">Private Cab • 6 Days</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-layout">
          <div>
            {/* Day-by-day Itinerary */}
            <section aria-labelledby="itinerary-heading" style={{ marginBottom: '2.75rem' }}>
              <span className="eyebrow">Day-by-day plan</span>
              <h2 id="itinerary-heading">Itinerary</h2>
              <ol className="timeline">
                {pkg.itinerary.map((item) => (
                  <li key={item.day} className="timeline-item">
                    <span className="timeline-dot" aria-hidden="true" />
                    <div className="timeline-head">
                      <div>
                        <span className="day-badge">Day {item.day}</span>
                        <h3 style={{ marginBottom: 0 }}>{item.title}</h3>
                      </div>
                      <span className="meal-badge">Meals: {item.meals}</span>
                    </div>
                    <p className="muted" style={{ marginBottom: 0 }}>
                      {item.description}
                    </p>
                    <div className="places-chips" aria-label={`Places on Day ${item.day}`}>
                      {item.places.map((place) => (
                        <span key={place} className="chip">
                          {place}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Inclusions & Exclusions */}
            <section
              aria-labelledby="inclusions-heading"
              style={{ marginBottom: '2.75rem' }}
            >
              <span className="eyebrow">What’s covered</span>
              <h2 id="inclusions-heading">Inclusions &amp; Exclusions</h2>
              <div className="grid-2">
                <div className="card-flat">
                  <h3>Included</h3>
                  <ul className="check-list">
                    {pkg.inclusions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="card-flat">
                  <h3>Not included</h3>
                  <ul className="check-list cross-list">
                    {pkg.exclusions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Hotels Table */}
            <section aria-labelledby="hotels-heading" style={{ marginBottom: '2.75rem' }}>
              <span className="eyebrow">Where you stay</span>
              <h2 id="hotels-heading">Hotels</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Destination</th>
                      <th>Stay</th>
                      <th>Deluxe Hotels</th>
                      <th>Other Categories</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pkg.hotelsTable.map((row) => (
                      <tr key={row.city}>
                        <td>
                          <strong>{row.city}</strong>
                        </td>
                        <td>{row.nights}</td>
                        <td>{row.deluxe}</td>
                        <td className="muted">{row.other}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Policies */}
            <section aria-labelledby="policies-heading">
              <span className="eyebrow">Policies</span>
              <h2 id="policies-heading">Cancellation, Children &amp; Good to Know</h2>

              <div className="card-flat" style={{ marginBottom: '1.25rem' }}>
                <h3>Cancellation policy</h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>When you cancel</th>
                        <th>Cancellation charge</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CANCELLATION_SLABS.map((slab) => (
                        <tr key={slab.id}>
                          <td>{slab.label}</td>
                          <td>
                            <strong>{slab.refundNote}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card-flat" style={{ marginBottom: '1.25rem' }}>
                <h3>Children policy</h3>
                <p style={{ marginBottom: 0 }}>{pkg.policies.children}</p>
              </div>

              <div className="card-flat">
                <h3>Good to know</h3>
                <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                  {pkg.policies.goodToKnow.map((note) => (
                    <li key={note} style={{ marginBottom: '0.45rem' }}>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Sticky Price & Book Now Box */}
          <aside className="sticky-box" aria-label="Package pricing and booking">
            <div className="price-label">Starting from</div>
            <div className="price-amount">{formatINR(startingPrice)}</div>
            <div className="price-sub">
              per person • demo prices (subject to confirmation)
            </div>

            <ul className="sticky-tiers" aria-label="Room categories">
              {pkg.categories.map((cat) => (
                <li key={cat.id}>
                  <span>{cat.name}</span>
                  <strong>{formatINR(cat.pricePerPerson)} / person</strong>
                </li>
              ))}
            </ul>

            <Link to={`/book/${pkg.slug}`} className="btn btn-block">
              Book now
            </Link>

            <div style={{ marginTop: '0.75rem' }}>
              <Link to="/contact" className="btn btn-secondary btn-block btn-sm">
                Ask on WhatsApp
              </Link>
            </div>

            <p
              className="muted"
              style={{ fontSize: '0.82rem', marginTop: '0.9rem', marginBottom: 0 }}
            >
              Pay 30% advance or full amount in demo mode. Questions? Call{' '}
              <a href={`tel:+91${COMPANY.phone}`}>+91 {COMPANY.phone}</a>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
