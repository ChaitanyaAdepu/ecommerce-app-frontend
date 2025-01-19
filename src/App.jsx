import React from 'react'
import Navbar from './components/NavBar/Navbar'
import Home from './components/Home/Home'
import ProductsPage from './components/Products/ProductsPage'
import SingleProductPage from './components/SingleProduct/SingleProductPage'
import CartPage from './components/Cart/CartPage'
import MyOrders from './components/Orders/MyOrders'
import AllRouting from './components/Common/AllRouting'


const App = () => {
  return (
    <div>
     <Navbar />
     {/* <Home /> */}
     {/* <ProductsPage /> */}
     {/* <SingleProductPage /> */}
     {/* <CartPage /> */}
     {/* <MyOrders /> */}
     <AllRouting />
    </div>
  )
}

export default App
