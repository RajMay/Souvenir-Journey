import { Link } from 'react-router-dom';
import { formatPrice } from '../data/packages';
import './PackageCard.css';

export default function PackageCard({ pkg, featured }) {
  return (
    <article className={`package-card ${featured ? 'featured' : ''}`}>
      <Link to={`/package/${pkg.id}`} className="package-card-link">
        <div className="package-card-image">
          <img src={pkg.image} alt={pkg.title} loading="lazy" />
          <span className="package-duration">{pkg.duration}</span>
        </div>
        <div className="package-card-body">
          <div className="package-meta">
            <span className="chip">{pkg.route?.split('→')[0]?.trim() || 'Tour'}</span>
            <span className="rating">★ {pkg.rating}</span>
          </div>
          <h3>{pkg.title}</h3>
          <p className="package-sub">{pkg.subtitle}</p>
          <ul className="package-highlights">
            {pkg.highlights?.slice(0, 2).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="package-footer">
            <div>
              <span className="price-from">from</span>
              <span className="price">{formatPrice(pkg.packageValue || pkg.price)}</span>
            </div>
            <span className="view-link">View details →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
