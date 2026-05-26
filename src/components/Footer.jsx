import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Souvenir Journey</p>
          <p className="footer-tag">Crafting journeys that stay with you.</p>
        </div>
        <div className="footer-cats">
          <span>Family Tours</span>
          <span>Honeymoon</span>
          <span>Group Tours</span>
          <span>Cruises</span>
          <span>Adventure</span>
          <span>Local Tours</span>
        </div>
        <p className="footer-note">
          Static demo for presentation · Images via Unsplash
        </p>
      </div>
    </footer>
  );
}
