import React, { useEffect, useState } from 'react'
import mainlogo from "../assets/mainlogo.png"
import { Link } from 'react-router-dom'

import pizza from "../assets/pizza3.png"
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { clearCart } from '../redux/cartSlice'

const OrderStatus =() => {
  const dispatch=useDispatch()
  const [array,setArray]=useState([
    "Order Recieved",
    "Preparing",
    "Baking",
    "Out For Delivery",
    "Delivered"
  ])
  const {orderId}=useParams()
  const [currentIndex,setCurrentIndex]=useState(-1)
  const [status,setStatus]=useState("")
   useEffect(()=>{
    const fetchStatus=async()=>{
       
      const res=await axios.get(`http://localhost:5000/getOrderStatus/${orderId}`)
      console.log(res)
      setStatus(res.data)
      setCurrentIndex(array.indexOf(res.data))
      
      
    
    }
    fetchStatus()
  })
  
  
  
  return (
    <>
    <div className='bg-gray-200 min-h-screen border'>
      <div className='mt-2 ml-5'>
      <img src={mainlogo} alt="" className='w-40    h-10 '/></div>
      <div className='flex justify-center items-center flex-col '>
        <div className='flex'>
          <div className=''>
          <img src={pizza} alt="" className='w-20 h-15 rotate-270 ' />
          </div>
          <h2 className='text-3xl text-red-500 font-bold'>Order Status</h2>
        </div>
        <div className='w-130  bg-white flex flex-col gap-5   rounded p-3'>
          <p>ORDER ID:{orderId}</p>
          <div className='flex flex-col justify-center items-center gap-5'>
          
          {array.map((e,index)=>{
            return <div key={index} className={currentIndex>=index ?"bg-green-500 rounded p-2 text-center w-[90%]":'w-[90%] bg-gray-400 border rounded p-2 text-center'}>{e}</div>
          })}
          <p>Estimated Time:25min</p>
          </div>
         
        </div>
        <Link to='/step1'className='mt-2 border px-5 py-3 text-2xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded' onClick={()=>dispatch(clearCart())}>Add More</Link>
      </div>
     
    </div>
    </>
  )
}

export default OrderStatus
