import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">Netflix Original</p>
        <h1>Unlimited movies, TV shows, and more.</h1>
        <p className="hero-description">
          Watch anywhere. Cancel anytime. Build your next React project one component at a time.
        </p>

        <div className="hero-buttons">
          <button className="play-button">Play</button>
          <button className="info-button">More Info</button>
        </div>
      </div>
    </section>
  )
}

export default Hero
