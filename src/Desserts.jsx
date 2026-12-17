
import React from 'react';
import './Desserts.css';

import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function Desserts() {

  const desserts = [
    {
      id: 101,
      name: 'Chocolate Cake',
      price: 120,
      quantity: '1 piece',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
      description: 'Rich and delicious chocolate cake'
    },
    {
      id: 102,
      name: 'Strawberry Ice Cream',
      price: 80,
      quantity: '2 scoops',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzgVlatQ6xNABBzQabHYTLPQZ28EA-C-WNRcTmawT8hA&s=10',
      description: 'Creamy strawberry flavored ice cream'
    },
    {
      id: 103,
      name: 'Donuts',
      price: 60,
      quantity: '2 pieces',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500',
      description: 'Soft and sweet glazed donuts'
    },
    {
      id: 104,
      name: 'Cupcake',
      price: 50,
      quantity: '1 piece',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500',
      description: 'Freshly baked creamy cupcake'
    },
    {
      id: 105,
      name: 'Brownie',
      price: 90,
      quantity: '2 pieces',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500',
      description: 'Soft and fudgy chocolate brownies'
    },
    {
      id: 106,
      name: 'Cheesecake',
      price: 140,
      quantity: '1 slice',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500',
      description: 'Smooth and creamy cheesecake'
    },
    {
      id: 107,
      name: 'Macarons',
      price: 100,
      quantity: '4 pieces',
      image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500',
      description: 'Colorful and crispy French macarons'
    },
    {
      id: 108,
      name: 'Waffles',
      price: 110,
      quantity: '1 plate',
      image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500',
      description: 'Crispy waffles with sweet toppings'
    },
    {
      id: 109,
      name: 'Pancakes',
      price: 100,
      quantity: '3 pieces',
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500',
      description: 'Fluffy pancakes with honey'
    },
    {
      id: 110,
      name: 'Gulab Jamun',
      price: 60,
      quantity: '4 pieces',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFJ0g7olF76WAujYglhd6bBLtRjXoT1zx8PQ98ZqGWXw&s=10',
      description: 'Traditional sweet and soft gulab jamun'
    }
  ];

  const dispatch = useDispatch();

  return (
    <div className="dessert-container">

      <ToastContainer position="top-right" autoClose={2000} />

      <header className="dessert-header">
        <div>
          <span className="dessert-tag">SWEET MOMENTS</span>
          <h1>Delicious Desserts 🍰</h1>
          <p>Make every moment sweeter with our delicious treats.</p>
        </div>
      </header>

      <div className="dessert-grid">

        {desserts.map((dessert) => (
          <div className="dessert-card" key={dessert.id}>

            <div className="dessert-image-box">
              <span className="dessert-label">🍰 Special</span>
              <img src={dessert.image} alt={dessert.name} />
            </div>

            <div className="dessert-info">

              <h3>{dessert.name}</h3>

              <p className="dessert-description">
                {dessert.description}
              </p>

              <div className="dessert-bottom">
                <div>
                  <h2>₹{dessert.price}</h2>
                  <span className="dessert-quantity">
                    / {dessert.quantity}
                  </span>
                </div>

                <button onClick={() => {
                  dispatch(addToCart(dessert));
                  toast.success(`${dessert.name} added to cart successfully!`);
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

export default Desserts;
