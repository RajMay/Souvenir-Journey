import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPackage, getCategory, formatPrice } from '../data/packages';
import './PackageDetail.css';

export default function PackageDetail() {
  const { packageId } = useParams();
  const pkg = getPackage(packageId);
  const [activeDay, setActiveDay] = useState(0);
  const [booked, setBooked] = useState(false);

  if (!pkg) {
    return (
      <div className="container not-found page-enter">
        <h1>Package not found</h1>
        <Link to="/" className="btn btn-primary">
          Browse packages
        </Link>
      </div>
    );
  }

  const category = getCategory(pkg.categoryId);

  const handleBook = () => {
    setBooked(true);
  };

  return (
    <div className="package-detail page-enter">
      <section className="detail-hero">
        <img src={pkg.image} alt={pkg.title} className="detail-hero-img" />
        <div className="detail-hero-overlay" />
        <div className="container detail-hero-content">
          <Link to={`/category/${pkg.categoryId}`} className="back-link">
            ← {category?.name || 'Packages'}
          </Link>
          <span className="chip">{pkg.duration}</span>
          <h1>{pkg.title}</h1>
          <p className="detail-sub">{pkg.subtitle}</p>
          <p className="detail-route">{pkg.route}</p>
          {pkg.dates && <p className="detail-dates">{pkg.dates}</p>}
        </div>
      </section>

      <div className="container detail-layout">
        <main className="detail-main">
          {pkg.gallery?.length > 0 && (
            <div className="gallery-row">
              {pkg.gallery.map((src, i) => (
                <img key={i} src={src} alt="" loading="lazy" />
              ))}
            </div>
          )}

          <section className="detail-block">
            <h2>Overview</h2>
            <p>{pkg.overview}</p>
            {pkg.weather && (
              <div className="info-pills">
                <span>🌤 {pkg.weather}</span>
                {pkg.peak && <span>📅 Peak: {pkg.peak}</span>}
              </div>
            )}
          </section>

          <section className="detail-block">
            <h2>Highlights</h2>
            <ul className="highlights-list">
              {pkg.highlights?.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>

          {pkg.flights && (
            <section className="detail-block">
              <h2>Flights</h2>
              <div className="flight-cards">
                <div className="flight-card">
                  <h4>Outbound</h4>
                  <p>
                    {pkg.flights.outbound.from} → {pkg.flights.outbound.to}
                  </p>
                  <p>
                    {pkg.flights.outbound.depart} · Arrive {pkg.flights.outbound.arrive}
                  </p>
                </div>
                <div className="flight-card">
                  <h4>Return</h4>
                  <p>
                    {pkg.flights.return.from} → {pkg.flights.return.to}
                  </p>
                  <p>
                    {pkg.flights.return.depart} · Arrive {pkg.flights.return.arrive}
                  </p>
                </div>
              </div>
            </section>
          )}

          {pkg.accommodation && (
            <section className="detail-block">
              <h2>Accommodation</h2>
              <div className="hotel-cards">
                {pkg.accommodation.map((acc) => (
                  <div key={acc.city} className="hotel-card">
                    <h4>
                      {acc.nights} nights · {acc.city}
                    </h4>
                    <p className="hotel-name">{acc.hotel}</p>
                    <p>{'★'.repeat(acc.stars)} · {acc.note}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {pkg.itinerary && (
            <section className="detail-block">
              <h2>Itinerary</h2>
              <div className="itinerary-tabs">
                {pkg.itinerary.map((day, i) => (
                  <button
                    key={day.day}
                    type="button"
                    className={activeDay === i ? 'active' : ''}
                    onClick={() => setActiveDay(i)}
                  >
                    Day {day.day}
                  </button>
                ))}
              </div>
              <div className="itinerary-panel">
                <h3>
                  Day {pkg.itinerary[activeDay].day}: {pkg.itinerary[activeDay].title}
                </h3>
                <ul>
                  {pkg.itinerary[activeDay].items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {pkg.budget && (
            <section className="detail-block">
              <h2>Budget breakdown</h2>
              <table className="budget-table">
                <tbody>
                  {pkg.budget.map((row) => (
                    <tr key={row.label} className={row.highlight ? 'highlight' : ''}>
                      <td>{row.label}</td>
                      <td>
                        {typeof row.amount === 'number'
                          ? formatPrice(row.amount)
                          : row.amount}
                      </td>
                    </tr>
                  ))}
                  <tr className="total-row">
                    <td>{pkg.priceLabel}</td>
                    <td>{formatPrice(pkg.price)}</td>
                  </tr>
                </tbody>
              </table>
            </section>
          )}

          {pkg.inclusions && (
            <section className="detail-block">
              <h2>Inclusions</h2>
              <ul className="inclusions-list">
                {pkg.inclusions.map((inc) => (
                  <li key={inc}>✓ {inc}</li>
                ))}
              </ul>
            </section>
          )}
        </main>

        <aside className="booking-card">
          <div className="booking-card-inner">
            <p className="booking-rating">
              ★ {pkg.rating} <span>({pkg.reviews} reviews)</span>
            </p>
            <p className="booking-price-label">{pkg.packageLabel}</p>
            <p className="booking-price">{formatPrice(pkg.packageValue || pkg.price)}</p>
            {pkg.price !== pkg.packageValue && (
              <p className="booking-total">
                {pkg.priceLabel}: {formatPrice(pkg.price)}
              </p>
            )}
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={handleBook}
              disabled={booked}
            >
              {booked ? '✓ Interest recorded (demo)' : 'Book this package'}
            </button>
            <p className="booking-note">
              Static demo — no payment. Click simulates booking for presentation.
            </p>
            <Link to="/" className="btn btn-outline btn-block">
              Browse more trips
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
