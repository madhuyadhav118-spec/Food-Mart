
import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Desserts from './Desserts';
import Drinks from './Drinks';
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import "./App.css";
import { useSelector } from "react-redux";
import { FaCarrot, FaDrumstickBite, FaGlassWhiskey, FaHome, FaIceCream } from "react-icons/fa";

function App() {

  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Navigation Bar */}
        <nav className="navbar">

          <div className="logo">
            🛒 FreshMart
          </div>

          <div className="nav-links">

            <Link to="/home" className="nav-link">
              <FaHome/>   Home
            </Link>

            <Link to="/veg" className="nav-link">
            <FaCarrot />   Veg
            </Link>

            <Link to="/nonveg" className="nav-link">
              <FaDrumstickBite />   NonVeg
            </Link>

            <Link to="/desserts" className="nav-link">
                <FaIceCream/>  Desserts
            </Link>
            <Link to="/drinks" className="nav-link">
                <FaGlassWhiskey/>  Drinks
            </Link>

            <Link to="/cart" className="nav-link">
              🛒 Cart ({cartItems.length})
            </Link>

            <Link to="/aboutus" className="nav-link">
              About Us
            </Link>

          </div>

        </nav>

        {/* Page Content */}
        <main className="page-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<NonVeg />} />

            <Route path="/desserts" element={<Desserts />} />

            <Route path="/drinks" element={<Drinks />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="/aboutus" element={<AboutUs />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
