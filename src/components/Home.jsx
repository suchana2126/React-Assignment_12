import { ArrowRight, ShieldCheck, Truck, Headphones } from "lucide-react";

function Home({ onShopNow }) {
  return (
    <section className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">✦ DISCOVER SOMETHING NEW</span>

          <h1>
            Shopping made
            <span> simple & delightful.</span>
          </h1>

          <p>
            Explore products you'll love, discover everyday essentials,
            and enjoy a shopping experience designed around you.
          </p>

          <button onClick={onShopNow}>
            Explore Collection
            <ArrowRight size={19} />
          </button>

          <div className="hero-trust">
            <div>
              <strong>100%</strong>
              <span>Secure Shopping</span>
            </div>
            <div>
              <strong>Easy</strong>
              <span>Order Tracking</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>
          <div className="hero-product">
            <div className="hero-product-icon">🛍️</div>
            <span>YOUR NEXT FAVOURITE</span>
            <h3>It's all here.</h3>
          </div>
          <div className="floating-note note-one">✦ Great finds</div>
          <div className="floating-note note-two">♡ Made for you</div>
        </div>
      </div>

      <div className="home-benefits">
        <div>
          <Truck size={25} />
          <div>
            <strong>Convenient Shopping</strong>
            <span>Browse from anywhere</span>
          </div>
        </div>

        <div>
          <ShieldCheck size={25} />
          <div>
            <strong>Secure Experience</strong>
            <span>Your details stay protected</span>
          </div>
        </div>

        <div>
          <Headphones size={25} />
          <div>
            <strong>Customer Support</strong>
            <span>We're here to help</span>
          </div>
        </div>
      </div>

      <div className="home-bottom">
        <span>THE SHOPSPHERE EXPERIENCE</span>
        <h2>Find what you love. Enjoy every moment.</h2>
        <button onClick={onShopNow}>
          Start Shopping <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}

export default Home;