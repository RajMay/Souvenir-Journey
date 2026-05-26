import { Link } from 'react-router-dom';
import { categories, packages } from '../data/packages';
import PackageCard from '../components/PackageCard';
import './Home.css';

export default function Home() {
  const featured = packages.find((p) => p.id === 'family-malaysia-singapore');

  return (
    <div className="home page-enter">
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
            alt="Travel aesthetic"
          />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <p className="hero-eyebrow">Souvenir Journey</p>
          <h1>
            Where every journey
            <em> feels curated</em>
          </h1>
          <p className="hero-desc">
            Family escapes, honeymoons, group adventures, cruises & local trails —
            browse packages crafted for your next presentation-ready getaway.
          </p>
          <div className="hero-search">
            <div className="search-field">
              <label>Where to?</label>
              <select defaultValue="" onChange={() => {}}>
                <option value="">Choose destination</option>
                <option>Malaysia & Singapore</option>
                <option>Maldives</option>
                <option>Rajasthan</option>
                <option>Goa Cruise</option>
                <option>Ladakh</option>
              </select>
            </div>
            <div className="search-field">
              <label>Trip type</label>
              <select defaultValue="">
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="search-field">
              <label>Duration</label>
              <select defaultValue="">
                <option value="">Any length</option>
                <option>Weekend (2–3 days)</option>
                <option>Week (5–8 days)</option>
              </select>
            </div>
            <Link to="/package/family-malaysia-singapore" className="btn btn-primary search-btn">
              Explore trips
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>6+</strong>
              <span>Travel categories</span>
            </div>
            <div>
              <strong>4.8★</strong>
              <span>Avg. guest rating</span>
            </div>
            <div>
              <strong>2026</strong>
              <span>Season ready</span>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="section categories-section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Explore by mood</h2>
            <p className="section-sub">
              Pinterest-inspired aesthetics for every kind of traveller — click a category to see packages.
            </p>
          </div>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/category/${cat.id}`} className="category-card">
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <div className="category-card-overlay">
                  <h3>{cat.name}</h3>
                  <p>{cat.tagline}</p>
                  <span className="category-arrow">Browse →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="section packages-section">
        <div className="container">
          <div className="section-head row">
            <div>
              <h2 className="section-title">Featured packages</h2>
              <p className="section-sub">
                Including the Malaysia–Singapore family plan from your travel assignment.
              </p>
            </div>
            <Link to={`/package/${featured?.id}`} className="btn btn-outline">
              Full itinerary
            </Link>
          </div>
          <div className="packages-grid">
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                featured={pkg.id === 'family-malaysia-singapore'}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section promo-banner">
        <div className="container promo-inner">
          <img
            src={featured?.image}
            alt="Featured family tour"
            className="promo-image"
          />
          <div className="promo-text">
            <span className="chip">Presentation highlight</span>
            <h2>{featured?.title}</h2>
            <p>{featured?.overview}</p>
            <p className="promo-dates">
              <strong>{featured?.dates}</strong> · {featured?.duration}
            </p>
            <Link to={`/package/${featured?.id}`} className="btn btn-primary">
              View 7-day itinerary & budget
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
