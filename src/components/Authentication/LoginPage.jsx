import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import {z} from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {login} from '../../services/userServices'
import './LoginPage.css'
import { NavLink, useNavigate } from 'react-router-dom';
import SignupPage from './SignupPage';

const LoginPage = () => {
  let navigate = useNavigate(); 
  const [formError, setFormError] = useState("")

  const onSubmit = async (formData) => {
    try {
      await login(formData)
      navigate("/home")
    } catch (err) {
      console.error("Login failed:", err);
      if (err.response && err.response.status === 400) {
          setFormError(err.response.data.message)
      } else {
          setFormError("An unexpected error occurred.");
      }
    }
  };

  const schema = z.object ({
    email: z.string().email().min(3),
    password: z.string().min(6)
  })
  const routeChange = () =>{ 
    let path = `/signup`; 
    navigate(path);
  }

  const googleSignIn = () =>{ 
    let path = `http://localhost:8080/oauth2/authorization/google`; 
    window.open(path,'_blank');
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
            {formError && <em>{formError}</em>}
            <div className='form_signup'>
              <label className='form_inputs label'>New User?</label>
              <button type='button' className='search_button form_submit'
              onClick={routeChange} >
              SignUp 
            </button>

            <br></br>

            <button type='button' className='search_button form_submit'
              onClick={googleSignIn} >
              SignIn with Google
            </button>

           

            </div>
        </div>

      </form>
    </section>
  )
}

export default LoginPage
