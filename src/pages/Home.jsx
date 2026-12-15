import { Link } from 'react-router-dom';
import {
  COMPANY,
  HERO_IMAGE,
  PACKAGES,
  ROUTE_STOPS,
  SIGHTS,
  WHY_US,
} from '../data.js';
import PackageCard from '../components/PackageCard.jsx';

const DEFAULT_SLUG = PACKAGES[0].slug;

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        {/* TODO(photos): Replace temporary demo hero photo with client photography */}
        <img
          className="hero-bg-img"
          src={HERO_IMAGE.url}
          alt={HERO_IMAGE.alt}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-inner">
          <span className="hero-kicker">Himachal Pradesh • Private Cab Tours</span>
          <h1 id="hero-heading">{COMPANY.tagline}</h1>
          <p className="hero-sub">
            From Delhi’s morning start to Shimla’s pines, Manali’s valleys, and
            Naggar’s quiet ridges — travel Himachal in your own private cab with
            curated hotels and meals taken care of.
          </p>
          <div className="hero-cta">
            <Link to={`/book/${DEFAULT_SLUG}`} className="btn">
              Book now
            </Link>
            <Link to="/packages" className="btn btn-ghost">
              See packages
            </Link>
          </div>
        </div>
      </section>

      <section className="route-section" aria-labelledby="route-heading">
        <div className="container">
          <div className="section-head" style={{ marginBottom: '1.25rem' }}>
            <span className="eyebrow">Your route</span>
            <h2 id="route-heading" style={{ marginBottom: '0.35rem' }}>
              Delhi to the heart of Himachal
            </h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              6 days and 5 nights across four memorable stops in one private cab.
            </p>
          </div>

          <div className="route-svg-wrap" role="img" aria-label="Route from Delhi (Pick-up) to Shimla (2 nights), Manali (3 nights), and Naggar (Drop-off)">
            <svg className="route-svg" viewBox="0 0 1040 165" fill="none">
              <path
                d="M 85 78 C 215 24, 305 130, 415 78 C 525 26, 615 130, 725 78 C 820 34, 885 102, 955 78"
                stroke="var(--line)"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M 85 78 C 215 24, 305 130, 415 78 C 525 26, 615 130, 725 78 C 820 34, 885 102, 955 78"
                stroke="var(--primary)"
                strokeWidth="3.5"
                strokeDasharray="10 10"
                strokeLinecap="round"
              />
              {[
                { x: 85, y: 78, stop: ROUTE_STOPS[0] },
                { x: 415, y: 78, stop: ROUTE_STOPS[1] },
                { x: 725, y: 78, stop: ROUTE_STOPS[2] },
                { x: 955, y: 78, stop: ROUTE_STOPS[3] },
              ].map(({ x, y, stop }) => (
                <g key={stop.name} transform={`translate(${x}, ${y})`}>
                  <circle
                    r="13"
                    fill="var(--surface)"
                    stroke="var(--primary)"
                    strokeWidth="5"
                  />
                  <text
                    y="38"
                    textAnchor="middle"
                    fill="var(--ink)"
                    fontFamily="var(--head)"
                    fontSize="18"
                    fontWeight="800"
                  >
                    {stop.name}
                  </text>
                  <text
                    y="60"
                    textAnchor="middle"
                    fill="var(--muted)"
                    fontFamily="var(--body)"
                    fontSize="14"
                    fontWeight="500"
                  >
                    {stop.detail}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <ol className="route-stops-mobile" aria-label="Route stops">
            {ROUTE_STOPS.map((stop, index) => (
              <li key={stop.name} className="route-stop-pill">
                <div className="eyebrow" style={{ marginBottom: '0.15rem' }}>
                  Stop {index + 1}
                </div>
                <strong>{stop.name}</strong>
                <div className="muted" style={{ fontSize: '0.85rem' }}>
                  {stop.detail}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="packages-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Signature tour</span>
            <h2 id="packages-heading">Featured Himachal package</h2>
            <p className="muted">
              Complete 6-day itinerary with private cab, deluxe hotels, and daily
              breakfast &amp; dinner.
            </p>
          </div>

          <div className="package-list">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why travel with us</span>
            <h2 id="why-heading">Built by people who live in these hills</h2>
            <p className="muted">
              {COMPANY.footerLine} Here is how we make mountain travel effortless.
            </p>
          </div>

          <div className="grid-3">
            {WHY_US.map((item) => (
              <article key={item.code} className="card-flat">
                <span className="why-icon" aria-hidden="true">
                  {item.code}
                </span>
                <h3>{item.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sights-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sights on the route</span>
            <h2 id="sights-heading">Where your 6 days take you</h2>
            <p className="muted">
              Colonial ridges, cedarwood temples, snow valleys, and heritage
              castles along the Shimla–Manali–Naggar highway.
            </p>
          </div>

          <div className="grid-4">
            {SIGHTS.map((sight) => (
              <article key={sight.name} className="sight-card">
                {/* TODO(photos): Replace temporary demo photo with real client photo */}
                <div
                  className={`photo-slot ${
                    sight.altGradient ? 'photo-slot-alt' : ''
                  }`}
                >
                  <img
                    className="photo-slot-img"
                    src={sight.imageUrl}
                    alt={sight.imageAlt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className="photo-slot-caption">{sight.photoNote}</span>
                </div>
                <div className="sight-body">
                  <div className="sight-loc">{sight.location}</div>
                  <h3>{sight.name}</h3>
                  <p className="muted" style={{ marginBottom: 0, fontSize: '0.9rem' }}>
                    {sight.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
