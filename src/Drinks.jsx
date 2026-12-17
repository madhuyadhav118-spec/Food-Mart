
import React from 'react';
import './Drinks.css';

import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function Drinks() {

  const drinks = [
    {
      id: 201,
      name: 'Orange Juice',
      price: 50,
      quantity: '250 ml',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500',
      description: 'Freshly squeezed orange juice'
    },
    {
      id: 202,
      name: 'Mango Juice',
      price: 60,
      quantity: '250 ml',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrSEleR_66D0gCgVGvqfe-Dbzg5x1Qg80DxSocCFcfWA&s=10',
      description: 'Sweet and refreshing mango juice'
    },
    {
      id: 203,
      name: 'Lemon Juice',
      price: 30,
      quantity: '250 ml',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzihZBWrN1q4cyNlwsrBxmYLs5s2Ctl2kGlK5C8Chizw&s=10',
      description: 'Refreshing fresh lemon drink'
    },
    {
      id: 204,
      name: 'Watermelon Juice',
      price: 45,
      quantity: '250 ml',
      image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500',
      description: 'Cool and naturally sweet watermelon juice'
    },
    {
      id: 205,
      name: 'Cold Coffee',
      price: 70,
      quantity: '300 ml',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500',
      description: 'Chilled creamy coffee with milk'
    },
    {
      id: 206,
      name: 'Strawberry Milkshake',
      price: 80,
      quantity: '300 ml',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500',
      description: 'Creamy strawberry milkshake'
    },
    {
      id: 207,
      name: 'Pineapple Juice',
      price: 55,
      quantity: '250 ml',
      image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500',
      description: 'Fresh tropical pineapple juice'
    },
    {
      id: 208,
      name: 'Apple Juice',
      price: 55,
      quantity: '250 ml',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7lB8K3zheoJSZXx4PG79hng7ETt7-NusVYiXv1XHKTw&s=10',
      description: 'Fresh and healthy apple juice'
    },
    {
      id: 209,
      name: 'Mint Mojito',
      price: 65,
      quantity: '300 ml',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjXwPayS2NWAlt1dumIEEqCD0l9jJJifkdoLXWa_mTxA&s=10',
      description: 'Refreshing mint and lime cooler'
    },
    {
      id: 210,
      name: 'Banana Milkshake',
      price: 70,
      quantity: '300 ml',
      image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500',
      description: 'Smooth and nutritious banana shake'
    }
  ];

  const dispatch = useDispatch();

  return (
    <div className="drinks-container">

      <ToastContainer position="top-right" autoClose={2000} />

      <header className="drinks-header">
        <div>
          <span className="drinks-tag">FRESH & REFRESHING</span>
          <h1>Refreshing Drinks 🥤</h1>
          <p>Fresh flavors and refreshing sips for every moment.</p>
        </div>
      </header>

      <div className="drinks-grid">

        {drinks.map((drink) => (
          <div className="drinks-card" key={drink.id}>

            <div className="drinks-image-box">
              <span className="drinks-label">🥤 Fresh</span>
              <img src={drink.image} alt={drink.name} />
            </div>

            <div className="drinks-info">

              <h3>{drink.name}</h3>

              <p className="drinks-description">
                {drink.description}
              </p>

              <div className="drinks-bottom">
                <div>
                  <h2>₹{drink.price}</h2>
                  <span className="drinks-quantity">
                    / {drink.quantity}
                  </span>
                </div>

                <button onClick={() => {
                  dispatch(addToCart(drink));
                  toast.success(`${drink.name} added to cart successfully!`);
                }}>
                  Add To Cart
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Drinks;
