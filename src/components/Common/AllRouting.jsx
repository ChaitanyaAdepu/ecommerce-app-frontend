import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Home/Home'
import ProductsPage from '../Products/ProductsPage'
import CartPage from './../Cart/CartPage';
import MyOrders from '../Orders/MyOrders';
import NotFound from './NotFound.jsx'
import SingleProductPage from '../SingleProduct/SingleProductPage.jsx';
import LoginPage from '../Authentication/LoginPage.jsx';
import SignupPage from '../Authentication/SignupPage.jsx'
import AddProducts from '../Admin/ManageProducts/AddProducts.jsx';

const AllRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/home" element={<Home />}/>
      
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<SingleProductPage />} />

      {/* <Route path="/products/1" element={<SingleProductPage />} /> */}


      <Route path="/cart" element={<CartPage />}/>
      <Route path="/myorders" element={<MyOrders />}/>
      <Route path="/login" element={<LoginPage />}/> 
      <Route path="/signup" element={<SignupPage />}/>
      <Route path="/products/add" element={<AddProducts />}/>
      <Route path="*" element={<NotFound />}/>
    </Routes>
  )
}

export default AllRouting
