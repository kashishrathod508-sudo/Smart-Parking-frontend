import React from "react";
import "../../assets/css/HomePage.css";

const HomePage = () => {
  return (
    <div className="app">


      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <p className="hero-kicker">Smart Parking Reservation</p>
            <h1 className="hero-title">Find Your Spot, Save Your Time.</h1>
            <p className="hero-subtitle">
              The ultimate tech-driven parking ecosystem providing real-time
              availability, seamless payments, and smart navigation.
            </p>

            <div className="hero-actions">
              <a href="/home/SlotBooking" className="hero-btn hero-btn-primary">
                Book a Spot
              </a>
              <a href="/home/services" className="hero-btn hero-btn-secondary">
                Our Services
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-image-placeholder">
              Parking Map / Car Image
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features">
          <header className="features-header">
            <h2>The Future of Smart Parking is Local</h2>
            <p>
              SpotSaver integrates advanced IoT solutions and real-time data to help
              you park faster, safer, and smarter.
            </p>
          </header>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon" />
              <h3>Real-Time Availability</h3>
              <p>
                Our network monitors every space, providing you with up-to-the-minute
                availability so you never circle the block again.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon" />
              <h3>Live Smart Navigation</h3>
              <p>
                Navigate directly to your reserved slot with integrated guidance
                for smooth arrivals.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon" />
              <h3>Seamless Payments</h3>
              <p>
                Securely authorize valet transactions within the app using safe,
                fast, and convenient payments in INR.
              </p>
            </div>
          </div>
        </section>

        {/* PARKING SERVICES */}
        <section className="parking-services">
          <header className="parking-services-header">
            <h2>Explore Our Valet & Parking Solutions</h2>
          </header>

          <div className="parking-services-list">
            <article className="service-card">
              <div className="service-image-placeholder" />
              <div className="service-content">
                <h3>Valet Parking</h3>
                <p className="service-badge">Available Online</p>
                <p className="service-spots">Available spots</p>
                <a href="/book-online" className="service-cta">
                  Secure Spot
                </a>
              </div>
            </article>

            <article className="service-card">
              <div className="service-image-placeholder" />
              <div className="service-content">
                <h3>Premium Reserved Slot</h3>
                <p className="service-badge">Explore Plans</p>
                <p className="service-spots">Fully booked</p>
                <a href="/book-online" className="service-cta">
                  Request to Book
                </a>
              </div>
            </article>

            <article className="service-card">
              <div className="service-image-placeholder" />
              <div className="service-content">
                <h3>Monthly Parking Pass</h3>
                <p className="service-badge">Available Online</p>
                <p className="service-spots">Available spots</p>
                <a href="/book-online" className="service-cta">
                  More Info
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-it-works">
          <h2>How It Works</h2>

          <div className="how-grid">
            <div className="how-card">
              <p className="how-number">01</p>
              <h3 className="how-title">Locate Your Spot</h3>
              <p className="how-text">
                Open the SpotSaver app to view real-time parking availability around you.
              </p>
            </div>

            <div className="how-card">
              <p className="how-number">02</p>
              <h3 className="how-title">Instant Reservation</h3>
              <p className="how-text">
                Secure your preferred slot with a single tap. Our system confirms in seconds.
              </p>
            </div>

            <div className="how-card">
              <p className="how-number">03</p>
              <h3 className="how-title">Smart Navigation</h3>
              <p className="how-text">
                Activate live navigation within the app. Get precise directions to your spot.
              </p>
            </div>

            <div className="how-card">
              <p className="how-number">04</p>
              <h3 className="how-title">Automated Access</h3>
              <p className="how-text">
                Experience seamless entry. Your mobile reservation validates your access.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq">
          <h2>Frequently Asked Questions</h2>

          <div className="faq-list">
            <details className="faq-item">
              <summary className="faq-question">
                How do I pay for my parking reservation?
              </summary>
              <p className="faq-answer">
                We support all major credit cards, UPI, and popular digital wallets for
                quick and secure payments.
              </p>
            </details>

            <details className="faq-item">
              <summary className="faq-question">
                Can I cancel my booking if my plans change?
              </summary>
              <p className="faq-answer">
                Yes, you can cancel your reservation up to 30 minutes before your
                booking time, subject to policy.
              </p>
            </details>

            <details className="faq-item">
              <summary className="faq-question">
                How does the live navigation feature work?
              </summary>
              <p className="faq-answer">
                Once your spot is reserved, our integrated GPS navigation guides you
                directly to your parking location.
              </p>
            </details>

            <details className="faq-item">
              <summary className="faq-question">
                Is my vehicle insured while using SpotSaver?
              </summary>
              <p className="faq-answer">
                Every booking includes comprehensive coverage as per our partner
                parking providers’ policies.
              </p>
            </details>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="cta">
          <h2>The Future of Valet Technology is Real‑Time.</h2>
          <p>
            SpotSaver transforms how you interact with the city by making parking
            predictable, cashless, and effortless.
          </p>
          <a href="/service-page" className="cta-btn">
            Discover the Platform
          </a>
        </section>
      </main>

    </div>
  );
};

export default HomePage;