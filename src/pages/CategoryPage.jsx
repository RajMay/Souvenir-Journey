import { Link, useParams } from 'react-router-dom';
import { getCategory, getPackagesByCategory } from '../data/packages';
import PackageCard from '../components/PackageCard';
import './CategoryPage.css';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = getCategory(categoryId);
  const categoryPackages = getPackagesByCategory(categoryId);

  if (!category) {
    return (
      <div className="container not-found page-enter">
        <h1>Category not found</h1>
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </div>
    );
  }

  return (
    <div className="category-page page-enter">
      <section
        className="category-hero"
        style={{ backgroundImage: `url(${category.heroImage})` }}
      >
        <div className="category-hero-overlay" />
        <div className="container category-hero-content">
          <Link to="/" className="back-link">
            ← All categories
          </Link>
          <h1>{category.name}</h1>
          <p>{category.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {categoryPackages.length === 0 ? (
            <p className="empty-msg">Packages coming soon for this category.</p>
          ) : (
            <div className="packages-grid">
              {categoryPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
