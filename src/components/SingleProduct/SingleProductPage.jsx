import React, { useState } from 'react'
import './SingleProductPage.css'
import QuantityInput from './QuantityInput';

const product = { id: 1,
     title: "Product Title",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maxime aliquid rerum a? Fugiat soluta facilis deleniti voluptatibus ab architecto dolores a, vero, beatae veniam error doloribus quia laudantium? Error fuga consequuntur quia accusantium? Consequatur modi laboriosam saepe culpa, ab atque.",
       price: 9.99, 
       images: [ "https://m.media-amazon.com/images/I/61rsvRIn8OL._SL1500_.jpg", "https://m.media-amazon.com/images/I/71aPidQDaYL._SL1500_.jpg", "https://m.media-amazon.com/images/I/61rsvRIn8OL._SL1500_.jpg", "https://m.media-amazon.com/images/I/71764JNKQML._SL1500_.jpg", ],
        stock: 10, };


const SingleProductPage = () => {

  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <section className='align-center single_product'>
        <div className='align-center'>
            <div className='single_product_thumbnails'>
            {
                product.images.map( (image, index) => 
                <img src={image} className={selectedImage === index ? 'selected_image' : ''}
                alt={product.title} onClick={ () => setSelectedImage(index) }/>
                )
            }
            </div>
            <img src={product.images[selectedImage]} alt={product.title} className='single_product_display' />

        </div>
        <div className='single_product_details'>
            <h1 className='single_product_title'>
                {product.title}
            </h1>
            <p className='single_product_description'>
                {product.description}
            </p>
            <p className='single_product_price'>
                ${product.price.toFixed(2)}
            </p>

            <h2 className="quantity_title">Quantity: </h2>
            <QuantityInput />
            {/* <div className='align_center quantity_input'>
                <button className='quantity_input_button' disabled> {" "} - {""} </button>
                <p className='quantity_input_count'>
                    1
                </p>
                <button className='quantity_input_button' > + </button>
                
            </div> */}
            <div className="search_button add_cart">
                Add to Cart
            </div>
        </div>
    </section>
  )
}

export default SingleProductPage
