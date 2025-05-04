import React, { useEffect } from 'react'
import './ProductsList.css'
import ProductCard from './ProductCard'
import { Outlet, useSearchParams } from 'react-router-dom'
import { useState } from 'react';
import apiClient from '../../utils/api-client';
import useData from '../../hooks/useData';
import ProductSkeleton from './ProductSkeleton';
import Pagination from '../Common/Pagination';

const ProductsList = () => {

    const [search, setSearch] = useSearchParams();
    const category = search.get("category")
    const page = search.get("page")

//   const [products, setProducts] = useState([])  
//   const [error, setError] = useState("")
  
//   useEffect( () => {
//     apiClient.get("/products").then(res => setProducts(res.data.products)).catch(error => console.log(error),
//      setError(error.message))
//   }, [] )
  const {data, error, isLoading} = useData("/products", {
    params: {
        category,
        page
    }
  }, [category, page])
   
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  const handlePageChange = (page) => {
    const currentParams = Object.fromEntries([...search])
    setSearch({...currentParams, page : page})
  }
  
  return (
    <section className='products_list_section'>
        
        <header className="align_center products_list_header">
            <h2>Products</h2>
            <select name='sort' id='' className='products_sorting'>
                <option value=''>
                    Relevance
                </option>
                <option value='price desc'>
                    Price High to Low
                </option>
                <option value='price asc'>
                    Price Low to High
                </option>
                <option value='rating asc'>
                    Rating Low to High
                </option>
                <option value='rating asc'>
                Rating Low to High
                </option>
            </select>
        </header>
        <div className="products_list">
            {/* <ProductCard /> */}
            {error && <em className='form_error'>{error}</em>}
            {isLoading ? skeletons.map( (n) => <ProductSkeleton key={n}/>)
            :
                data?.products &&
                data.products.map(product => <ProductCard key={product.productId} id={product.productId}
                    image={product.imageURL} price={product.price} title={product.productName} rating={product.rating} ratingCounts="120" stock={product.quantity}/>)
            }

        </div>
        {data && <Pagination totalPosts={data.totalProducts} postsPerPage={8} onClick={handlePageChange}
        currentPage={page}/>}
      </section>
  )
}

export default ProductsList
