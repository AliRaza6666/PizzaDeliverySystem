import React from 'react'
import Step1Cart from '../components/step1Cart'
import mainlogo from "../assets/mainlogo.png"
import mozarella from "../assets/mozarella.png"
import permesan from "../assets/permesan.png"
import feta from "../assets/feta.png"
import cheddar from "../assets/cheddar.png"
import provolone from "../assets/provolone.png"
import cartImg from "../assets/cartImg.svg"
import Step3Cart from '../components/Step3Cart'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useState,useEffect } from 'react'
import axios from 'axios'
const Step3 = () => {
  let number = useSelector((state) => state.cart.items.length)
   const [cheeze,setCheeze]=useState([])
    useEffect(()=>{
      const fetchData=async()=>{
         let res=await axios("http://localhost:5000/getAllCheeze")
         setCheeze(res.data)
      }
      fetchData()
      
    },[])
  return (
      <div className='bg-linear-to-b from-orange-50 to-yellow-100'>
     <div className='flex justify-between'>
        <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
        <span>
        <img src={cartImg} alt="Cart" className=' invert w-10 mr-5 mt-4'/>
        {number>0 &&  <div className='h-5 w-5 rounded-4xl bg-red-500 text-white text-center relative -mt-13 ml-5 flex justify-center items-center'>{number}</div>}
       
        </span>
        </div>
    <h1 className='ml-10 mt-5  text-center text-5xl font-extrabold text-amber-700.'>Step-3 : Choose Cheeze Type</h1>
    <div className='flex justify-center items-center m-10 gap-10 flex-wrap'>
      {cheeze.map((e,index)=>{
        return  <Step3Cart key={index} img={`http://localhost:5000/images/${e.img}`} title={e.name}/>
      })}
   
    {/* <Step3Cart img={cheddar} title={"Cheddar Cheeze"}/>
    
    <Step3Cart img={provolone} title={"Provolone Cheeze"}/>
    <Step3Cart img={permesan} title={"Permesan Cheeze"}/>
    <Step3Cart img={feta} title={"Feta Cheeze"}/> */}

    </div>
    <div className='text-right relative bottom-4 p-5 mt-5'>
        <Link to="/Step4" className='border px-5 py-3 text-2xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded' >NEXT</Link>
    </div>
    </div>
  )
}
export default Step3