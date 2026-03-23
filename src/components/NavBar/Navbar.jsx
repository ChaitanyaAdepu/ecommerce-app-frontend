import React, { useEffect, useState } from "react";
import "./Navbar.css";
import LinkWithIcon from "./LinkWithIcon";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
    const { user, setUser } = useAuth();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    MdSettingsBackupRestore(null)
  };
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  }, []);
  return (
    <nav className="align-center navbar">
      <div className="align-center">
        <h1 className="navbar_heading">
          <Link to="/home">DigiShop</Link>
        </h1>
      </div>
      <div className="align-center navbar_links">
        <LinkWithIcon title="Home" link="/home" />
        <LinkWithIcon title="Products" link="/products" />
        {!user && <LinkWithIcon title="LogIn" link="/login" />}
        <LinkWithIcon title="My Orders" link="/myorders" />
        <NavLink to="/cart" className="align-center">
          Cart <p className="align-center cart_counts">{cartCount}</p>
        </NavLink>
      </div>
      <form className="align-center navbar_form">
        <input
          type="text"
          className="navbar_search"
          placeholder="Search Products"
        />
        <button type="submit" className="search_button">
          Search
        </button>
      </form>
      {user && <div className="user-dropdown">
        <p className="align-center user_profile_icon">CA</p>
        <div className="dropdown-card">
          <ul>
            <li>
              <Link to="/myprofile">Profile</Link>
            </li>
            <li>
              <Link to="/myorders">Orders</Link>
            </li>
            <li>
              <Link to="/settings">Settings</Link>
            </li>
            <li>
              <Link onClick={handleLogout} to="/">
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </div>}
    </nav>
  );
}

export default Navbar;
