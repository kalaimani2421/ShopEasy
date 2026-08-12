import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-badge">🛍️ WELCOME TO SHOPEASY</span>

          <h1>
            Shop Smart.
            <br />
            <span>Live Better.</span>
          </h1>

          <p>
            Discover quality products, amazing deals and everything you need
            in one simple shopping experience.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="shop-button">
              Shop Now →
            </Link>

            <Link to="/products" className="explore-button">
              Explore Products
            </Link>
          </div>

          <div className="hero-features">
            <div>
              <strong>500+</strong>
              <span>Products</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Support</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Secure</span>
            </div>
          </div>

        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="glow"></div>

          <div className="hero-card main-card">
            <div className="shopping-icon">🛍️</div>
            <h3>ShopEasy</h3>
            <p>Everything you love, in one place.</p>
          </div>

          <div className="floating-card card-one">
            ⚡ Best Deals
          </div>

          <div className="floating-card card-two">
            ⭐ Top Quality
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="category-section">
        <div className="section-heading">
          <span>EXPLORE</span>
          <h2>Shop by Category</h2>
        </div>

        <div className="category-grid">
          <Link to="/products" className="category-card">
            <div>💻</div>
            <h3>Electronics</h3>
            <p>Latest gadgets</p>
          </Link>

          <Link to="/products" className="category-card">
            <div>👕</div>
            <h3>Fashion</h3>
            <p>Style for everyone</p>
          </Link>

          <Link to="/products" className="category-card">
            <div>👟</div>
            <h3>Footwear</h3>
            <p>Walk in style</p>
          </Link>

          <Link to="/products" className="category-card">
            <div>🎒</div>
            <h3>Accessories</h3>
            <p>Complete your look</p>
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;