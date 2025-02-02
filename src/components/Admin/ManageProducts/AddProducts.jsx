import Table from '../../Common/Table'
import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import {z} from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import 'reactjs-popup/dist/index.css';
import { NavLink, useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup'
import './AddProducts.css'
import { TiTick } from 'react-icons/ti'
import { RxCrossCircled } from 'react-icons/rx'
import useData from '../../../hooks/useData'
import PostData from '../../../hooks/PostData'

const AddProducts = () => {

   
  const [addProductsMsg, setAddProductMsg] = useState("")  
  const [showPopup, setShowPopup] = useState(false);

  const [formData, setFormData] = useState();
  const { postData, response, error, isLoading } = PostData();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const onSubmit = async (data) => {
    // e.preventDefault();
    console.log(data)
    
    try {
      const response = await postData("/products/add", data); // Adjust the endpoint as needed
      console.log(response);
      
      setAddProductMsg("Added Product " + response + " Successfully.")
    } catch (err) {
      console.error("Error submitting data:", err);
      setAddProductMsg(err.message)
    }
    setShowPopup(true)

  };

    const schema = z.object({
        name: z.string().min(1, "Title is required"),
        description: z.string().min(1, "Description is required"),
        image: z.string().min(1, "Image is required"),
        code: z.string().min(1, "Product code is required"),
        price: z.number().min(0.01, "Price must be greater than 0"),
        quantity: z.number().min(1, "Quantity must be at least 1"),
        category: z.string().min(1, "Category is required"),
      });
    
    
    const {register, handleSubmit, formState:{errors}} = useForm({resolver: zodResolver(schema)})
  
  return (
    <>
    <section className='align-center form_page'>
      <form className='authentication_form' onSubmit={handleSubmit(onSubmit)}>
        <h2>Add Products</h2>
        <div className='form_inputs'>
            <div>
                <label htmlFor='name' >Product Title</label> 
                <input type="text" 
                id='name' className='form_text_input' placeholder='Title'
                {...register('name')}
                />
                {errors.title && <p className='error'>{errors.title.message}</p>}
            </div>
            <div>
                <label htmlFor='image'>Image Link</label>
                <input type='text' id='image' className='form_text_input' placeholder='Image Link'
                {...register('image')}
                />
                {errors.image && <p className='error'>{errors.image.message}</p>}
            </div>
            <div>
                <label htmlFor='description'>Description</label>
                <input type='text' id='description' className='form_text_input' placeholder='Description'
                {...register('description')}
                />
                {errors.description && <p className='error'>{errors.description.message}</p>}
            </div>
            <div>
                <label htmlFor='code'>Product Code</label>
                <input type='text' id='code' className='form_text_input' placeholder='Code'
                {...register('code')}
                />
                {errors.code && <p className='error'>{errors.code.message}</p>}
            </div>
            <div>
                <label htmlFor='price'>Price</label>
                <input type="number" placeholder="0.00"
                id='price' className='form_text_input'
                step="0.01"
                {...register('price', { valueAsNumber: true })}
                />
                {errors.price && <p className='error'>{errors.price.message}</p>}
            </div>

            <div>
                <label htmlFor='quantity'>Quantity</label>
                <input type="number" placeholder="0"
                id='quantity' className='form_text_input'
                {...register('quantity', { valueAsNumber: true })}
                />
                {errors.quantity && <p className='error'>{errors.quantity.message}</p>}
            </div>

            <div>
                <label htmlFor='category'>Category</label>
                <select id='category' className='products_sorting'
                {...register('category')}
                >
                    <option value='MOBILE'>
                        MOBILE
                    </option>
                    <option value='Books'>
                        Books
                    </option>
                </select>
                {errors.category && <p className='error'>{errors.category.message}</p>}
            </div>
            
            <button type='submit' className='search_button form_submit'>Submit</button>

          
        </div>

      </form>
    </section>

       <div>
       { (
    <Popup open={showPopup} position="center">
            <p>{addProductsMsg}</p>
            <div className={response == null ? '<TiTick className=\'popup_success\'/>' : '<RxCrossCircled  className=\'popup_failed\'/></Popup>'}>
            </div>
            
            {/* <RxCrossCircled  className='popup_failed'/> */}

            <button className="close-popup-btn" onClick={() => setShowPopup(false)}>Close</button>
    </Popup>
)}

       </div>
        
    </>
    
  )
}

export default AddProducts
