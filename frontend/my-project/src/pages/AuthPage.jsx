import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {user} from "../redux/userSlice"
const AuthPage = () => {
  const [logIn,setLogIn]=useState(true)
  const [signUp,setSignUp]=useState(false)
  const [name,setName]=useState("")
  const [password,setPassword]=useState("")
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const handleClick=()=>{
    setLogIn(prev=>!prev)
    setSignUp(prev=>!prev)
  
  }
  const handleSubmit=async()=>{
    
    if(logIn){
       let res=await axios.post("http://localhost:5000/checkUser",{"name":name,"password":password})
       if(res.data==true){
        dispatch(user(name))
        navigate("/step1")
       }
       else{
        alert("Incorrect Credentials")
       }
    }
    else{
      await axios.post("http://localhost:5000/createUser",{"name":name,"password":password})
      navigate("/step1")
    }
  }
  return (
    
    <div className='h-screen bg-slate-200 flex justify-center items-center'>
      {logIn && <div className='w-96 bg-white flex flex-col p-3 rounded'>
            <h1 className='text-center font-bold text-2xl'>Welcome Back</h1>
 
            <label htmlFor="">Name</label>
            <div className='border rounded'>
            <input type="text" className='w-full p-1' onChange={(e)=>setName(e.target.value)}/></div>
            <label htmlFor="">Password</label>
            <div className='border rounded'>
            <input type="text" className='w-full p-1' onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            <button className='p-2 border bg-green-600 my-5 rounded text-white' onClick={()=>handleSubmit()}>
                Submit
            </button>
            <p className='text-center hover:scale-105 cursor-pointer' onClick={()=>handleClick()}>No Account,Sign Up for free</p>

           
        </div>}
        {signUp && <div className='w-96 bg-white flex flex-col p-3 rounded'>
            <h1 className='text-center font-bold text-2xl'>Create Account</h1>
 
            <label htmlFor="">Name</label>
            <div className='border rounded'>
            <input type="text" className='w-full p-1' onChange={(e)=>setName(e.target.value)}/></div>
            <label htmlFor="">Password</label>
            <div className='border rounded'>
            <input type="text" className='w-full p-1' onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            <button className='p-2 border bg-green-600 my-5 rounded text-white'onClick={()=>handleSubmit()}>
                Submit
            </button>
            <p className='text-center hover:scale-105 cursor-pointer' onClick={()=>handleClick()}>Already have  Account,Login In</p>

           
        </div>}
        

    </div>
  )
}

export default AuthPage