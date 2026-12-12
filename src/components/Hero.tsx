function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <p className="eyebrow">FRESH INGREDIENTS. MADE WITH CARE.</p>

        <h1>
          Good food.
          <br />
          Better <span>moments.</span>
        </h1>

        <p className="hero-description">
          Comforting Japanese-inspired dishes, freshly prepared every day and
          served in a warm room that feels like home.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#menu">
            Explore Our Menu ↗
          </a>

          <a className="secondary-button" href="#reservation">
            Reserve a Table
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85"
          alt="A bowl of shrimp ramen with soft-boiled eggs and snow peas"
          fetchPriority="high"
        />
        <span className="hero-badge">Today's pick · Shrimp Shoyu Ramen</span>
      </div>
    </section>
  );
}

export default Hero;
