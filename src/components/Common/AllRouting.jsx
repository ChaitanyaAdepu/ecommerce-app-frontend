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
import PrivateRoute from '../Authentication/PrivateRoute'
import PublicRoute from './../Authentication/PublicRoute';

const AllRouting = () => {
  
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />

      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<SingleProductPage />} />

      <Route path="/cart" element={<CartPage />} />

      {/* 🔐 Protected */}
      <Route 
        path="/myorders" 
        element={
          <PrivateRoute>
            <MyOrders />
          </PrivateRoute>
        } 
      />

      {/* 🔐 Admin (optional later) */}
      <Route 
        path="/products/add" 
        element={
          <PrivateRoute>
            <AddProducts />
          </PrivateRoute>
        } 
      />

      {/* 🚫 Only when NOT logged in */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } 
      />

      <Route 
        path="/signup" 
        element={
          <PublicRoute>
            <SignupPage />
          </PublicRoute>
        } 
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AllRouting
