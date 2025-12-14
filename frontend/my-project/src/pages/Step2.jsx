import React, { useEffect } from 'react'
import mainlogo from "../assets/mainlogo.png"
import Step1Cart from '../components/step1Cart'
import arrabiata from "../assets/arrabiata.png"
import barbecue from "../assets/barbecue.png"
import garlic from "../assets/garlic.png"
import pesto from "../assets/pesto.png"
import tomato from "../assets/tomato.png"
import cartImg from "../assets/cartImg.svg"
import { useSelector } from 'react-redux'
import Step2Cart from '../components/Step2Cart'
import { Link} from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
const Step2 = () => {
  let number = useSelector((state) => state.cart.items.length)
   const [sauces,setSauces]=useState([])
  useEffect(()=>{
    const fetchData=async()=>{
       let res=await axios("http://localhost:5000/getAllSauces")
       setSauces(res.data)
    }
    fetchData()
    
  },[])
  return (
    <div className='bg-linear-to-b from-orange-50 to-yellow-100 min-h-screen'>
         <div className='flex justify-between'>
            <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
            <span>
            <img src={cartImg} alt="Cart" className=' invert w-10 mr-5 mt-4'/>
            {number>0 &&  <div className='h-5 w-5 rounded-4xl bg-red-500 text-white text-center relative -mt-13 ml-5 flex justify-center items-center'>{number}</div>}
           
            </span>
            </div>
        <h1 className='ml-10 mt-5  text-center text-5xl font-extrabold text-amber-700.'>Step-2 : Choose Your Sauce</h1>
        <div className='flex flex-wrap justify-center items-center mt-10 gap-15'>
          {sauces.map((e,index)=>{
             return <Step2Cart key={index} img={`http://localhost:5000/images/${e.img}`} title={e.name}/>
          })}
            {/* <Step2Cart img={arrabiata}title="Spicy Arrabiata Sauce"/>
            <Step2Cart img={pesto}title="Pesto Sauce"/>
            <Step2Cart img={garlic}title="Garlic Sauce"/>
            <Step2Cart img={barbecue}title="Creamy Barbecue Sauce"/>
            
            <Step2Cart img={tomato}title="Tomato Sauce"/> */}
        </div>
    <div className='text-right relative bottom-4 p-5 mt-5'>
        <Link to="/Step3" className='border px-5 py-3 text-2xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded' >NEXT</Link>
    </div>
    </div>
  )
}

export default Step2