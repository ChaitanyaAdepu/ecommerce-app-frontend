import React from 'react'
import './Navbar.css'
import LinkWithIcon from './LinkWithIcon'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {

  return (
    <nav className='align-center navbar'>
      <div className='align-center'>
        <h1 className='navbar_heading'>
          <Link to="/home">DigiShop</Link>
        </h1>
        <form className='align-center navbar_form'>
            <input type='text' className='navbar_search' placeholder='Search Products'/>
            <button type='submit' className='search_button'>Search</button>
        </form>
      </div>
      <div className='align-center navbar_links'>
       <LinkWithIcon title="Home" link="/home" />
       <LinkWithIcon title="Products" link="/products" />
       <LinkWithIcon title="LogIn" link="/login" />
       <LinkWithIcon title="SignUp" link="/signup" />
       <LinkWithIcon title="My Orders" link="/myorders" />
       <LinkWithIcon title="Logout" link="/logout" />
       <NavLink to="/cart" className='align-center'> 
         Cart <p className='align-center cart_counts'>0</p>
       </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
