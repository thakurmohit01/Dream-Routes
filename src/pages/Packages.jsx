import { PACKAGES } from '../data.js';
import PackageCard from '../components/PackageCard.jsx';

export default function Packages() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Himachal Packages</h1>
          <p>
            Private cab tours crafted by our Himachal team — transparent
            inclusions, comfortable stays, and flexible booking.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="package-list">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
