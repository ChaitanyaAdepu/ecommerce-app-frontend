import React, { useEffect, useState } from 'react'
import './ProductsSideBar.css'
import LinkWithIcon from '../NavBar/LinkWithIcon'
import rocket from '../../assets/rocket.png'
import useData from '../../hooks/useData.js';


function ProductsSideBar() {

 const {data, error} = useData("products/categories")
  
  
  return (
    <>
    
        
            <aside className='products_sidebar'>
        
        {/* <h2> {category} </h2> */}
        <div className='category_links'>
            {
                error && <h3>{error}</h3>
            }
            {
                data && data.categories && 
        data.categories.map( (category) => <LinkWithIcon key={category.categoryName}
        title={category.categoryName} link={`/products?category=${category.categoryCode}`} emoji={rocket} sidebar={true}/>
    )

            }

        </div>
       
      </aside>

    </>
    
  )
}

export default ProductsSideBar
