import React from "react";
import {
  FaClipboardList,
  FaRocket,
  FaUsers,
  FaStar,
  FaEnvelope,
  FaPhone,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import "./App.css";

function Feature({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function Review({ text, author }) {
  return (
    <div className="review-card">
      <p>"{text}"</p>
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} color="#facc15" />
        ))}
      </div>
      <p className="author">— {author}</p>
    </div>
  );
}

function PricingCard({ title, price, features }) {
  return (
    <div className="pricing-card">
      <h3>{title}</h3>
      <p className="price">{price}</p>
      <ul>
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <button className="btn-primary">Choose Plan</button>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-contact">
        <h4>Contact Us</h4>
        <p>
          <FaEnvelope /> info@taskflow.com
        </p>
        <p>
          <FaPhone /> +961 12 345 678
        </p>
      </div>
      <div className="footer-social">
        <FaFacebook />
        <FaTwitter />
        <FaInstagram />
      </div>
      <p className="footer-copy">&copy; 2025 TaskFlow. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="App">
      <header className="hero-section">
        <h1>TaskFlow</h1>
        <p>Organize your life, one task at a time</p>
        <button className="btn-primary">Get Started</button>
      </header>

      <section className="features-section">
        <h2 className="section-title">Features</h2>
        <div className="features-container">
          <Feature
            icon={<FaClipboardList />}
            title="Task Management"
            description="Create and manage tasks with ease."
          />
          <Feature
            icon={<FaRocket />}
            title="Boost Productivity"
            description="Stay focused and get more done."
          />
          <Feature
            icon={<FaUsers />}
            title="Team Collaboration"
            description="Work seamlessly with your team."
          />
        </div>
      </section>

      <section className="reviews-section">
        <h2 className="section-title">Reviews</h2>
        <div className="reviews-container">
          <Review
            text="This app changed how I work!"
            author="Malak"
          />
          <Review
            text="Highly recommend for staying organized."
            author="lamar"
          />
          <Review
            text="TaskFlow keeps my team aligned and productive."
            author="Tia"
          />
        </div>
      </section>

      <section className="pricing-section">
        <h2 className="section-title">Pricing</h2>
        <div className="pricing-container">
          <PricingCard
            title="Free"
            price="$0 / month"
            features={[
              "Basic task management",
              "Up to 3 projects",
              "Community support",
            ]}
          />
          <PricingCard
            title="Pro"
            price="$9.99 / month"
            features={[
              "Unlimited projects",
              "Priority support",
              "Advanced analytics",
            ]}
          />
          <PricingCard
            title="Team"
            price="$29.99 / month"
            features={[
              "Team collaboration",
              "Admin controls",
              "Dedicated support",
            ]}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
