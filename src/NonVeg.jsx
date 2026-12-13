
import React from 'react';
import './NonVeg.css';
import { addToCart } from './CartSlice';
import { useDispatch } from 'react-redux';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {

  const foodItems = [
    // {
    //   id: 1,
    //   name: 'Chicken Biryani',
    //   price: 180,
    //   image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500',
    //   description: 'Delicious and spicy chicken biryani.',
    //   quantity: '1 Plate'
    // },
    {
      id: 2,
      name: 'Chicken Curry',
      price: 160,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500',
      description: 'Traditional spicy chicken curry.',
      quantity: '1 Plate'
    },
    {
      id: 3,
      name: 'Grilled Chicken',
      price: 220,
      image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500',
      description: 'Juicy and perfectly grilled chicken.',
      quantity: '1 Plate'
    },
    {
      id: 4,
      name: 'Fish Fry',
      price: 150,
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500',
      description: 'Crispy and tasty fried fish.',
      quantity: '1 Plate'
    },
    {
      id: 5,
      name: 'Prawns Fry',
      price: 250,
      image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500',
      description: 'Fresh prawns cooked with spices.',
      quantity: '1 Plate'
    },
    {
      id: 6,
      name: 'Mutton Curry',
      price: 280,
      image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500',
      description: 'Rich and spicy mutton curry.',
      quantity: '1 Plate'
    },
    {
      id: 7,
      name: 'Chicken Tikka',
      price: 200,
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      description: 'Smoky and delicious chicken tikka.',
      quantity: '1 Plate'
    },
    {
      id: 8,
      name: 'Fish Curry',
      price: 170,
      image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=500',
      description: 'Traditional fish curry with spices.',
      quantity: '1 Plate'
    },
    {
      id: 9,
      name: 'Chicken 65',
      price: 190,
      image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500',
      description: 'Spicy and crispy chicken starter.',
      quantity: '1 Plate'
    },
    {
      id: 10,
      name: 'Egg Curry',
      price: 100,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500',
      description: 'Boiled eggs in delicious curry.',
      quantity: '1 Plate'
    }
  ];

  let dispatch = useDispatch()

  return (
    <div className="nonveg-container">

      <ToastContainer position="top-center" autoClose={2000}/>

      <header className="nonveg-header">
        <span className="nonveg-tag">TASTY & FRESH</span>
        <h1>🍗 Delicious Non-Veg Collection</h1>
        <p>Enjoy delicious food, freshly prepared for you!</p>
      </header>

      {/* <div className="nonveg-section-title">
        <div>
          <h2>Explore Non-Veg Foods</h2>
          <p>Discover your favourite dishes</p>
        </div>

        <span>{foodItems.length} Products</span>
      </div> */}

      <div className="nonveg-grid">

        {foodItems.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image-box">
              <span className="food-label">🔥 Popular</span>
              <img src={item.image} alt={item.name} />
            </div>

            <div className="nonveg-info">

              <h3>{item.name}</h3>

              <p className="nonveg-description">
                {item.description}
              </p>

              <div className="nonveg-bottom">

                <div className="nonveg-price">
                  <h2>₹{item.price}</h2>
                  <span>/ {item.quantity}</span>
                </div>

                <button className="nonveg-add-btn" onClick={() => {dispatch(addToCart(item));
                                      toast.success(`Product ${item.name} added to Cart Sucessfully!`);}}>
                  
                  AddToCart
      </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NonVeg;
