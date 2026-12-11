import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  const navigate = useNavigate();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  const signup = () => navigate("/register");
  const goFeatures = () =>
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="app">
      <Navbar />

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">✦ THE FUTURE OF EVENT MANAGEMENT</p>
          <h1>
            Manage Events.
            <br />
            <span>Grow Your Business.</span>
          </h1>
          <p className="hero-description">
            One powerful platform to manage bookings, customers, payments and
            vendors. Everything your event business needs.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={signup}>Start Free Trial →</button>
            <button className="secondary-btn" onClick={goFeatures}>Explore Features</button>
          </div>
          {/* Replace with your real numbers when you have them */}
          <div className="hero-stats">
            <div><h2>500+</h2><p>Events Managed</p></div>
            <div><h2>50+</h2><p>Event Companies</p></div>
            <div><h2>₹2Cr+</h2><p>Payments Tracked</p></div>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-top">
            <span>EVENTPRO DASHBOARD</span>
            <span className="live">● LIVE</span>
          </div>
          <h3>Business Overview</h3>
          <div className="dashboard-grid">
            <div className="dash-box"><p>Total Bookings</p><h2>128</h2><small>+12% this month</small></div>
            <div className="dash-box"><p>Total Revenue</p><h2>₹2.4L</h2><small>+18% this month</small></div>
            <div className="dash-box"><p>Upcoming Events</p><h2>24</h2><small>Next 30 days</small></div>
            <div className="dash-box"><p>Customers</p><h2>86</h2><small>Active clients</small></div>
          </div>
          <div className="chart-placeholder">
            <span>BUSINESS GROWTH</span>
            <div className="chart-bars">
              {[35, 55, 42, 75, 60, 90].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }}></i>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <p className="tagline">POWERFUL FEATURES</p>
        <h2>Everything in One Place</h2>
        <div className="feature-grid">
          {[
            ["📅", "Event Booking", "Manage every event and booking easily."],
            ["👥", "Customers", "Organize customer details and history."],
            ["💳", "Payments", "Track advances, balances and invoices."],
            ["🤝", "Vendors", "Manage your event service partners."],
          ].map(([icon, title, text]) => (
            <div className="feature-card" key={title}>
              <span>{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing" id="pricing">
        <p className="tagline">SIMPLE PRICING</p>
        <h2>Choose Your Plan</h2>
        <div className="pricing-grid">
          <div className="price-card">
            <h3>Starter</h3>
            <h2>₹499<span>/month</span></h2>
            <p>For small event businesses</p>
            <button className="secondary-btn" onClick={signup}>Choose Starter</button>
          </div>
          <div className="price-card popular">
            <span className="popular-label">POPULAR</span>
            <h3>Professional</h3>
            <h2>₹999<span>/month</span></h2>
            <p>For growing event businesses</p>
            <button className="primary-btn" onClick={signup}>Choose Pro</button>
          </div>
          <div className="price-card">
            <h3>Business</h3>
            <h2>₹1,999<span>/month</span></h2>
            <p>For established companies</p>
            <button className="secondary-btn" onClick={signup}>Choose Business</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
