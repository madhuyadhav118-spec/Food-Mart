
import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
// import { ToastContainer } from 'react-toastify/unstyled';

import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function Veg() {

  const vegetables = [
    {
      id: 1,
      name: 'Tomato',
      price: 30,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500',
      description: 'Fresh and juicy red tomatoes'
    },
    {
      id: 2,
      name: 'Potato',
      price: 25,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500',
      description: 'Farm fresh quality potatoes'
    },
    {
      id: 3,
      name: 'Onion',
      price: 40,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=500',
      description: 'Fresh and healthy red onions'
    },
    {
      id: 4,
      name: 'Carrot',
      price: 50,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500',
      description: 'Crunchy and nutritious carrots'
    },
    {
      id: 5,
      name: 'Broccoli',
      price: 60,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500',
      description: 'Fresh green broccoli'
    },
    {
      id: 6,
      name: 'Capsicum',
      price: 45,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500',
      description: 'Fresh green bell peppers'
    },
    {
      id: 7,
      name: 'Cucumber',
      price: 35,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500',
      description: 'Cool and fresh cucumbers'
    },
    {
      id: 8,
      name: 'Cauliflower',
      price: 40,
      quantity: '1 piece',
      image: 'https://images.unsplash.com/photo-1568584711271-6c929fb49b60?w=500',
      description: 'Fresh white cauliflower'
    },
    // {
    //   id: 9,
    //   name: 'Brinjal',
    //   price: 35,
    //   quantity: '500 g',
    //   image: 'https://images.unsplash.com/photo-1652871410783-6d84e33a0c9f?w=500',
    //   description: 'Fresh purple brinjals'
    // },
    {
      id: 10,
      name: 'Spinach',
      price: 20,
      quantity: '1 bunch',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500',
      description: 'Fresh green leafy spinach'
    },
    {
      id: 11,
      name: 'Green Peas',
      price: 55,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=500',
      description: 'Sweet and fresh green peas'
    },
    {
      id: 12,
      name: 'Beetroot',
      price: 35,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=500',
      description: 'Healthy and nutritious beetroot'
    },
    {
      id: 13,
      name: 'Radish',
      price: 30,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500',
      description: 'Fresh and crunchy radish'
    },
    {
      id: 14,
      name: 'Pumpkin',
      price: 45,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500',
      description: 'Fresh farm grown pumpkin'
    },
    {
      id: 15,
      name: 'Lady Finger',
      price: 40,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500',
      description: 'Fresh and tender lady fingers'
    }
  ];

  let dispatch = useDispatch();

  return (

    
    <div className="veg-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <header className="veg-header">
        <div>
          {/* <span className="veg-tag">FRESH FROM FARM</span> */}
          <h1>Fresh Vegetables 🥦</h1>
          <p>Healthy choices, fresh everyday. Delivered to your doorstep.</p>
        </div>
      </header>

      {/* <div className="veg-section-title">
        <div>
          <h2>Explore Vegetables</h2>
          <p>Freshly picked for your kitchen</p>
        </div>
        <span>{vegetables.length} Products</span>
      </div> */}

      <div className="veg-grid">

        {vegetables.map((veg) => (
          <div className="veg-card" key={veg.id}>

            <div className="veg-image-box">
              <span className="fresh-label">🌿 Fresh</span>
              <img src={veg.image} alt={veg.name} />
            </div>

            <div className="veg-info">
              <h3>{veg.name}</h3>

              <p className="veg-description">
                {veg.description}
              </p>

              
          <div className="veg-bottom">
            <div>
              <h2>₹{veg.price}</h2>
              <span className="veg-quantity">
                / {veg.quantity}
              </span>

               <button onClick={() => {dispatch(addToCart(veg));
                      toast.success(`Product ${veg.name} added to Cart Sucessfully!`);}}>
        
                  AddToCart
                </button>
            </div>

           

          </div>


            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Veg;
