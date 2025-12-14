import React, { useState } from 'react'
import mainlogo from "../assets/mainlogo.png"
import cartImg from "../assets/cartImg.svg"
import { useDispatch } from 'react-redux'
import { addToCart, addVeggies } from '../redux/cartSlice'
import { useSelector } from 'react-redux'

import { Link } from 'react-router-dom'
const Step4 = () => {

  let number = useSelector((state) => state.cart.items.length)
  const dispatch=useDispatch()
    const veggies = [
    "Onions",
    "Bell Peppers",
    "Mushrooms",
    "Sweet Corn",
    "Black Olives",
    "Tomatoes",
    "Jalapeños",
    "Baby Spinach",
    "Garlic",
    "Green Chilies",
  ];
  const [veggie,setVeggies]=useState([])
const handleRadio=(e)=>{
   let prevVeggies=veggie
   if(prevVeggies.includes(e)){
    prevVeggies=prevVeggies.filter((v)=>v!==e)
   }
   else{
      prevVeggies=[...prevVeggies,e]

   }
   
   setVeggies(prevVeggies)
   dispatch(addVeggies(prevVeggies))
}
  return (
    <div className='bg-linear-to-b from-orange-50 to-yellow-100 h-screen'>
         <div className='flex justify-between'>
            <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
            <span>
            <img src={cartImg} alt="Cart" className=' invert w-10 mr-5 mt-4'/>
            {number>0 &&  <div className='h-5 w-5 rounded-4xl bg-red-500 text-white text-center relative -mt-13 ml-5 flex justify-center items-center'>{number}</div>}
           
            </span>
            </div>
        <h1 className='ml-10 mt-5  text-center text-5xl font-extrabold text-amber-700.'>Step-4 : Choose Your Veggies</h1>
        <div className='flex justify-center items-center'>
        <div className='flex flex-wrap justify-center items-center mt-10 gap-15 w-[50%]' >
            {veggies.map((e,index)=>{

              return <div key={index}className='flex justify-center items-center gap-5 border rounded p-2 hover:bg-green-300 hover:scale-105 transition duration-100' onClick={()=>handleRadio(e)}>
            <input type="radio" readOnly checked={veggie.includes(e)}/>
           <label htmlFor="">{e}</label>
           
           </div>
            })}
           
        </div>
        </div>
        <div>
    <div className='flex justify-end mr-5 mt-5'>
        <Link to="/reviewOrder"className='border px-5 py-3 text-2xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded' onClick={()=>dispatch(addToCart())}>
        NEXT</Link>
    </div>
    </div>
    </div>
  )
}

export default Step4