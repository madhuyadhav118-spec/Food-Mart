
import React from 'react';
import './AboutUs.css';

function AboutUs() {

  const features = [
    {
      icon: '🥗',
      title: 'Fresh & Quality Food',
      description: 'We focus on delivering fresh, hygienic and quality food from trusted food providers.'
    },
    {
      icon: '🚀',
      title: 'Fast Delivery',
      description: 'Get your favourite meals delivered to your doorstep quickly and conveniently.'
    },
    {
      icon: '💰',
      title: 'Affordable Prices',
      description: 'Enjoy delicious meals at reasonable prices with exciting offers and discounts.'
    },
    {
      icon: '❤️',
      title: 'Customer Satisfaction',
      description: 'Your happiness matters to us. We aim to make every food ordering experience special.'
    },
    {
      icon: '🍕',
      title: 'Wide Food Selection',
      description: 'Explore different cuisines, vegetarian dishes, non-vegetarian meals and desserts.'
    },
    {
      icon: '📱',
      title: 'Easy Ordering',
      description: 'Our simple platform makes browsing food and placing orders easy for everyone.'
    }
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}

      <section className="about-hero">

        <div className="about-hero-content">

          <span>WELCOME TO FRESHMART</span>

          <h1>
            Good Food.
            <br />
            <span>Good Mood.</span>
          </h1>

          <p>
            Bringing delicious food closer to you.
            Discover your favourite meals and enjoy
            a wonderful food ordering experience.
          </p>

        </div>

      </section>

      {/* About Introduction */}

      {/* <section className="about-intro">

        <div className="about-intro-image">

          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
            alt="Fresh and delicious food"
          />

        </div>

        <div className="about-intro-content">

          <span className="about-label">WHO WE ARE</span>

          <h2>
            About <span>FreshMart</span>
          </h2>

          <p>
            FreshMart is an online food ordering platform
            designed to make discovering and ordering
            delicious food simple and convenient.
          </p>

          <p>
            Our platform brings customers and food providers
            together, allowing users to explore different
            food options, select their favourite dishes and
            place orders easily.
          </p>

          <p>
            Whether you love traditional Indian food,
            spicy biryani, delicious pizzas, burgers or
            desserts, FreshMart makes food discovery enjoyable.
          </p>

          <div className="about-checks">
            <p>✓ Easy food ordering</p>
            <p>✓ Veg and Non-Veg options</p>
            <p>✓ Affordable food choices</p>
            <p>✓ Convenient delivery experience</p>
          </div>

        </div>

      </section> */}

      {/* Mission and Vision */}

      <section className="mission-section">

        <div className="mission-card">

          <div className="mission-icon">🎯</div>

          <h2>Our Mission</h2>

          <p>
            Our mission is to make food ordering simple,
            convenient and accessible by connecting customers
            with a variety of delicious food options.
          </p>

        </div>

        <div className="mission-card">

          <div className="mission-icon">🌟</div>

          <h2>Our Vision</h2>

          <p>
            Our vision is to create a reliable food ordering
            platform where customers can discover great food,
            enjoy convenience and have a satisfying experience.
          </p>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="why-section">

        <div className="about-heading">

          <span>WHY FRESHMART?</span>

          <h2>Why Choose Us?</h2>

          <p>
            We make your food ordering experience
            easier, faster and more enjoyable.
          </p>

        </div>

        <div className="features-grid">

          {features.map((feature, index) => (

            <div className="about-feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* Statistics */}

      <section className="about-stats">

        <div className="stat-item">
          <h2>100%</h2>
          <p>Customer Focus</p>
        </div>

        <div className="stat-item">
          <h2>24/7</h2>
          <p>Online Access</p>
        </div>

        <div className="stat-item">
          <h2>50+</h2>
          <p>Food Choices</p>
        </div>

        <div className="stat-item">
          <h2>100%</h2>
          <p>Food Happiness</p>
        </div>

      </section>

      {/* Call To Action */}

      <section className="about-cta">

        <h2>Good Food Is Always a Good Idea!</h2>

        <p>
          Explore delicious dishes and discover
          your next favourite meal with FreshMart.
        </p>

        <a href="/home">
          Explore Our Menu →
        </a>

      </section>

      {/* Footer */}

      <footer className="about-footer">

        <h2>FreshMart<span>.</span></h2>

        <p>
          Bringing happiness to your plate,
          one delicious meal at a time.
        </p>

        <div className="about-footer-line"></div>

        <p>© 2026 FreshMart. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default AboutUs;
