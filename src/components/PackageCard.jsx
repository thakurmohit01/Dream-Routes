import { Link } from 'react-router-dom';
import { formatINR } from '../data.js';

export default function PackageCard({ pkg }) {
  const startingPrice = Math.min(
    ...pkg.categories.map((cat) => cat.pricePerPerson)
  );

  return (
    <article className="package-card">
      <div className="package-duration">
        <span className="package-days">{pkg.days} days</span>
        <span className="package-nights">/ {pkg.nights} nights</span>
        <span className="package-route-tag">{pkg.routeSummary}</span>
      </div>

      <div className="package-body">
        <h3>
          <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>
        <p className="muted" style={{ marginBottom: 0 }}>
          {pkg.summary}
        </p>
        <ul className="package-highlights" aria-label="Package highlights">
          {pkg.highlights.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="package-pricing">
        <div>
          <div className="price-label">Starting from</div>
          <div className="price-amount">{formatINR(startingPrice)}</div>
          <div className="price-sub">per person (demo price)</div>
        </div>
        <div className="package-card-actions">
          <Link to={`/packages/${pkg.slug}`} className="btn btn-secondary btn-sm">
            View details
          </Link>
          <Link to={`/book/${pkg.slug}`} className="btn btn-sm">
            Book now
          </Link>
        </div>
      </div>
    </article>
  );
}
