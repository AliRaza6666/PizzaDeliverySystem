import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import mainlogo from "../assets/mainlogo.png"
import StuffedCrust from "../assets/StuffedCrust.png"
import Step1Cart from '../components/step1Cart'
import WholeWheatCrust from "../assets/WholeWheatCrust.png"
import ThinCrust from "../assets/ThinCrust.png"
import ClassicHandTossed from "../assets/ClassicHandTossed.png"
import cheezeBurst from "../assets/cheezeBurst.png"
import cartImg from "../assets/cartImg.svg"
import { useDispatch, useSelector } from 'react-redux'
import { store } from '../redux/store'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Step1 = () => {
  const [orderId,setOrderId]=useState("")
  const navigate=useNavigate()
  const handleClick=()=>{
    console.log(orderId)
    navigate(`/OrderStatus/${orderId}`)
  }
  let number = useSelector((state) => state.cart.items.length)
  const [pizza,setPizza]=useState([])
  useEffect(()=>{
    const fetchData=async()=>{
       let res=await axios("http://localhost:5000/getAllPizza")
       setPizza(res.data)
    }
    fetchData()
    
  },[])
  console.log(pizza)
  return (
    <>
      <div className='bg-linear-to-b from-orange-50 to-yellow-100 min-h-screen'>
        <div className='flex justify-between'>
          
          <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
          <span className='flex gap-2 justify-center items-end'>
            <input type="text" className='border bg-white text-black mt-2 p-2' placeholder='See Your Order Status' value={orderId} onChange={(e)=>setOrderId(e.target.value)}/>
            <button className='border h-[70%] p-4  flex justify-center items-center bg-amber-200 font-bold  rounded' onClick={()=>handleClick()}>Search</button>
            <img src={cartImg} alt="Cart" className=' invert w-10 ' />


            {number > 0 && <div className='h-5 w-5 rounded-4xl bg-red-500 text-white text-center relative -top-8 -left-13 flex justify-center items-center'>{number}</div>}

          </span>
        </div>

        <h1 className='ml-10 mt-5  text-center text-5xl font-extrabold text-amber-700.'>Step-1 : Choose Your Pizza</h1>
        <div className='flex justify-center items-center m-10 gap-10 flex-wrap'>
          {pizza.length>0 ? pizza.map((e,index)=>{
            return <Step1Cart key={index} img={`http://localhost:5000/images/${e.img}`} title={e.name} />
          }): ""}
          
             
      
          {/* <Step1Cart img={StuffedCrust} title={"Stuffed Crust Pizza"} />
          <Step1Cart img={WholeWheatCrust} title={"Whole Wheat Crust Pizza"} />
          <Step1Cart img={ClassicHandTossed} title={"Classic Hand Tossed Pizza"} />
          <Step1Cart img={ThinCrust} title={"Thin Crust Pizza"} />
          <Step1Cart img={cheezeBurst} title={"Cheeze Burst Pizza"} /> */}

        </div>
        <div className='text-right relative bottom-4 p-5'>
          <Link to='/step2'className='border px-5 py-3 text-2xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded ' >NEXT</Link>
        </div>
      </div>
    </>
  )
}

export default Step1