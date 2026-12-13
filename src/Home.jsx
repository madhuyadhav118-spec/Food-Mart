
import React, { useState } from 'react';
import './Home.css';

function Home() {

  const [search, setSearch] = useState('');

  const categories = [
    { icon: '🍕', name: 'Pizza' },
    { icon: '🍔', name: 'Burgers' },
    { icon: '🍗', name: 'Chicken' },
    { icon: '🍜', name: 'Noodles' },
    { icon: '🍰', name: 'Desserts' },
    { icon: '🥗', name: 'Healthy Food' }
  ];

  const foodItems = [
    {
      id: 1,
      name: 'Chicken Biryani',
      category: 'Biryani, Indian',
      price: 180,
      rating: 4.8,
      time: '25-30 min',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600'
    },
    {
      id: 2,
      name: 'Cheese Pizza',
      category: 'Pizza, Italian',
      price: 220,
      rating: 4.5,
      time: '20-25 min',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600'
    },
    {
      id: 3,
      name: 'Veg Burger',
      category: 'Burger, Fast Food',
      price: 120,
      rating: 4.3,
      time: '15-20 min',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    },
    {
      id: 4,
      name: 'Chocolate Cake',
      category: 'Dessert, Bakery',
      price: 150,
      rating: 4.7,
      time: '15-20 min',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600'
    }
  ];

  const filteredFoods = foodItems.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase()) ||
    food.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="food-home">

      {/* Hero Section */}

      <section className="food-hero">

        <div className="hero-content">

          <span className="hero-tag">
            FOOD MADE WITH LOVE ❤️
          </span>

          <h1>
            Discover the Best
            <br />
            <span>Food Near You!</span>
          </h1>

          <p>
            From delicious biryani to cheesy pizza,
            discover amazing food and enjoy fast delivery
            right at your doorstep.
          </p>

          <div className="food-search">

            <span>📍</span>

            <input
              type="text"
              placeholder="Search for pizza, biryani, burgers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={() => document.getElementById('popular').scrollIntoView({ behavior: 'smooth' })}>
              Search
            </button>

          </div>

          <div className="hero-features">
            <span>🚀 Fast Delivery</span>
            <span>🍽️ Fresh Food</span>
            <span>⭐ Best Quality</span>
          </div>

        </div>

      </section>

      {/* Categories Section */}

      <section className="food-categories">

        <div className="food-heading">
          <span>EXPLORE MENU</span>
          <h2>What's on your mind?</h2>
          <p>Choose your favourite food category.</p>
        </div>

        <div className="category-grid">

          {categories.map((item, index) => (

            <div className="category-card" key={index}>

              <div className="category-icon">
                {item.icon}
              </div>

              <h3>{item.name}</h3>

            </div>

          ))}

        </div>

      </section>

      {/* Popular Food Section */}
{/* 
      <section className="popular-food" id="popular">

        <div className="food-heading">
          <span>OUR SPECIAL MENU</span>
          <h2>Popular Dishes</h2>
          <p>Discover delicious food loved by everyone.</p>
        </div>

        <div className="popular-grid">

          {filteredFoods.length > 0 ? (

            filteredFoods.map((food) => (

              <div className="food-card" key={food.id}>

                <div className="food-image">

                  <img src={food.image} alt={food.name} />

                  <span className="food-rating">
                    ⭐ {food.rating}
                  </span>

                  <span className="food-discount">
                    20% OFF
                  </span>

                </div>

                <div className="food-details">

                  <div className="food-title">
                    <h3>{food.name}</h3>
                    <span>🟢</span>
                  </div>

                  <p className="food-category">
                    {food.category}
                  </p>

                  <div className="food-info">

                    <h3>₹{food.price}</h3>

                    <span>🕒 {food.time}</span>

                  </div>

                  <button
                    className="add-food-btn"
                    onClick={() => alert(food.name + ' selected!')}
                  >
                    Add to Cart +
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="no-food">
              <h3>😔 No food items found</h3>
              <p>Try searching with another food name.</p>
            </div>

          )}

        </div>

      </section> */}

      {/* Offer Section */}

      <section className="food-offer">

        <div className="offer-content">

          <span>LIMITED TIME OFFER 🎉</span>

          <h2>
            Get 30% OFF on
            <br />
            Your First Order!
          </h2>

          <p>
            Delicious food, exciting discounts
            and happiness delivered to your home.
          </p>

          <button onClick={() => window.scrollTo({
            top: 0,
            behavior: 'smooth'
          })}>
            Order Now →
          </button>

        </div>

        <div className="offer-image">
          🍔 🍕 🍟
        </div>

      </section>

      {/* Footer */}

      <footer className="food-footer">

        <h2>FreshMart<span>.</span></h2>

        <p>
          Good food, great mood. We deliver happiness
          to your doorstep.
        </p>

        <div className="footer-features">
          <span>🍽️ Quality Food</span>
          <span>🚀 Fast Delivery</span>
          <span>❤️ Customer Satisfaction</span>
        </div>

        <hr />

        <p>© 2026 FreshMart. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default Home;
