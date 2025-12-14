import React from 'react'
import mainlogo from "../assets/mainlogo.png"
import { Navigate, useNavigate } from 'react-router-dom'
import account from "../assets/account.png"

function Navbar() {
  const navigate=useNavigate()
  return (
    <div className='flex justify-between  p-2 '>
    <img src={mainlogo} alt="" className='w-40 h-10 ml-4' />
    <div className='flex gap-3 mr-4  '>
        
        <span className='flex border p-2  rounded bg-yellow-300 cursor-pointer hover:scale-110 transform duration-200 font-semibold gap-1' onClick={()=>navigate("/auth")}>
          <span>
          <img src={account} alt="account image" className='h-6' />
          </span>
          <span ></span>LOGIN</span>
    </div>
    </div>
  )
}

export default Navbar