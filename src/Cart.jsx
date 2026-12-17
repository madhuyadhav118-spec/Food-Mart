import React from 'react';
import './Cart.css';
import { useDispatch, useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import { clear, decrementQuantity, incrementQuantity, removeFromCart } from './CartSlice';
import QRCode from 'react-qr-code';

function Cart() {
  const cartItems = useSelector(globalState => globalState.cart);

  const grandTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  let dispatch = useDispatch();

  return (
    <div className="cart-container">

      <ToastContainer position='top-right' autoClose={3000}/>

      <div className="cart-heading">
        <h1>My Shopping Cart 🛒</h1>
        <p>Review your products before placing your order.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
        </div>
      ) : (

        <div className="cart-layout">

          {/* Product List */}
          <div className="cart-products">

            <div className="cart-products-heading">
              <h2>Shopping Items</h2>
              <span>{cartItems.length} Products</span>
            </div>

              <button
                className="clear-cart-btn"
                onClick={() => {
                  dispatch(clear());
                  toast.info("Cart cleared successfully!");
                }}
                    >
              🗑 Clear Cart
            </button>


            {cartItems.map(item => (

              <div className="cart-product-card" key={item.id}>

                <div className="cart-product-image">
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                </div>

                <div className="cart-product-details">

                  <h3>{item.name}</h3>

                  <p className="cart-product-description">
                    {item.description || 'Fresh and quality product'}
                  </p>

                  <div className="cart-product-meta">

                    <span className="cart-price">
                      Price: ₹{item.price}
                    </span>

                    <div className="quantity-control">

                      <button
                        className="quantity-btn minus-btn"
                        onClick={() => dispatch(decrementQuantity(item))}
                        // disabled={item.quantity <= 1}
                      >
                        −
                      </button>

                      <span className="quantity-value">
                        {item.quantity}
                      </span>

                      <button
                        className="quantity-btn plus-btn"
                        onClick={() => dispatch(incrementQuantity(item))}
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <div className="cart-product-bottom">

                    <h3 className="cart-item-total">
                      ₹{item.price * item.quantity}
                    </h3>

                    <button className="cart-remove-btn" onClick={() => {dispatch(removeFromCart(item));
                      toast.error(`Product ${item.name} removed from cart successfully!`);}}> 
                      🗑 Remove
                    </button>

                  </div>

                </div>

              </div>
              

            ))}

          </div>

          {/* Order Summary */}
          <div className="cart-summary">

            <h2>Price Details</h2>

            <div className="summary-row">
              <span>Total Products</span>
              <span>{cartItems.reduce(
                (sum, item) => sum + item.quantity, 0
              )}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{grandTotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <span className="free-delivery">FREE</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row grand-total">
              <strong>Total Amount</strong>
              <strong>₹{grandTotal}</strong>
            </div>

            
            <QRCode value = {`upi://pay?pa=7989475709@nyes&pn=Madhu Store&am=${grandTotal.toFixed(2)}&cu=INR`} />
            <p>UPI ID : merchant@upi</p>
           

            {/* <button className="checkout-btn">
              Proceed to Checkout →
            </button> */}

            
    

            <p className="secure-message">
              🔒 Safe and Secure Shopping
            </p>

          </div>
          

        </div>
        

        
      )}
      

    </div>
  );
}

export default Cart;
