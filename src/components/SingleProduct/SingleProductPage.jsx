import React, { useState } from 'react'
import './SingleProductPage.css'
import QuantityInput from './QuantityInput';
import { useParams } from 'react-router-dom';
import useData from '../../hooks/useData';
import noimage from '../../assets/no_image.png'


const SingleProductPage = () => {

  const [selectedImage, setSelectedImage] = useState(0)
  const {id} = useParams()
  const {data: product, error, isLoading} = useData(`/products/${id}`);

  console.log(product)
  
  return (
    <section className='align-center single_product'>
        {product && product.products[0] && <> <div className='align-center'>
            <div className='single_product_thumbnails'>
            {
                product.products[0].imageURL.map( (image, index) => 
                <img src={image ? image : noimage} className={selectedImage === index ? 'selected_image' : ''}
                alt={product.title} onClick={ () => setSelectedImage(index) }/>
                )
            }
            {/* <img src={product.products[0].imageURL ? product.products[0].imageURL: noimage} className={product.products[0].imageURL ? 'selected_image' : ''}
                alt={product.products[0].productName} onClick={ () => setSelectedImage(index) }/> */}
            </div>
            <img src={product.products[0].imageURL && product.products[0].imageURL[0] ? product.products[0].imageURL[0] : noimage} alt={product.products[0].productName} className='single_product_display' />

        </div>
        <div className='single_product_details'>
            <h1 className='single_product_title'>
                {product.products[0].productName}
            </h1>
            <p className='single_product_description'>
                {product.products[0].description}
            </p>
            <p className='single_product_price'>
                ${product.products[0].price ? product.products[0].price.toFixed(2) : 0}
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
        </>}
    </section>
  )
}

export default SingleProductPage
