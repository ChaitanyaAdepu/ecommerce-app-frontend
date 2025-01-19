import React from 'react'
import './ProductCard.css'
import noimage from '../../assets/no_image.png'
import star from '../../assets/white-star.png'
import basket from '../../assets/basket.png'
import { Link, NavLink, Outlet } from 'react-router-dom'
import SingleProductPage from '../SingleProduct/SingleProductPage'

const ProductCard = ({id, image, price, title, rating, ratingCounts, stock}) => {

  // const productOnClick = () => {
  //   return <SingleProductPage to="/products/1" />
  // }
  // console.log(id, image, price, title, rating, ratingCounts, stock)
  return (
    <article className='product_card'>
    <div className='product_image'>
       <NavLink to={`/products/${id}`}><img src={image && image[0] ? image : noimage} alt="product image"/> </NavLink>

       {/* <a href="products/1"><img src={iphone} alt="product image"/> </a> */}
    </div>
    <div className='product_details'>
        <h3 className='product_price'>{price}</h3>
        <p className='product_title'>{title}</p>
        <footer className="aling-center product_info_footer">
            <div className='align-center'>
                <p className='align-center product_rating'>
                <img src={star} alt='star' className='product_rating_img'/> {rating} 
                </p>
                <p className='product_review_count'>{ratingCounts}</p>
                { stock > 0 && <button className='add_to_cart'>
                <img src={basket} alt='add to basket' />
            </button>}
            </div>
           
        </footer>
    </div>
</article>
  )
}
export default ProductCard
