import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import {z} from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

import './LoginPage.css'
import { NavLink, useNavigate } from 'react-router-dom';
import SignupPage from './SignupPage';

const LoginPage = () => {

  const onSubmit = (formData) => console.log(formData);

  const schema = z.object ({
    email: z.string().email().min(3),
    password: z.string().min(6)
  })
  let navigate = useNavigate(); 
  const routeChange = () =>{ 
    let path = `/signup`; 
    navigate(path);
  }
  
  const {register, handleSubmit, formState:{errors}} = useForm({resolver: zodResolver(schema)})

  return (
    <section className='align-center form_page'>
      <form className='authentication_form' onSubmit={handleSubmit(onSubmit)}>
        <h2>Login Form</h2>
        <div className='form_inputs'>
            <div>
                <label htmlFor='email' >Email</label> 
                <input type="email" {...register("email")}
                id='name' className='form_text_input' placeholder='Enter your Email'
                
                />
                {errors.email && (<em className="form_error">{errors.email.message}</em>)}
            </div>
       
            <div>
                <label htmlFor='password'>Password</label>
                <input type="password" name='password' {...register("password")}
                className='form_text_input' placeholder='Enter your Password' 
                />
                {errors.password && (<em className="form_error">{errors.password.message}</em>)}

            </div>
            <button type='submit' className='search_button form_submit'>Submit</button>

            <div className='form_signup'>
              <label className='form_inputs label'>New User?</label>
              <button type='button' className='search_button form_submit'
              onClick={routeChange} >
              SignUp 
            </button>

            </div>
        </div>

      </form>
    </section>
  )
}

export default LoginPage
