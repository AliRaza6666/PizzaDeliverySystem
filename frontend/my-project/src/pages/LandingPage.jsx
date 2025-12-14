import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import img1 from  "../assets/landingPageimg1.png"
import img2 from "../assets/landingPageimg2.png"
import img3 from "../assets/landingPageimg3.png"
import img4 from "../assets/landingPageimg4.png"
import Footer from '../components/Footer'
import LandingPageCard from '../components/LandingPageCard'
import fastDeliveryimg from "../assets/fastDeliveryImg.png"
import fastestGrowingImg from "../assets/fastestGrowingImg.png"
import FreshIngredientsImg from "../assets/FreshIngredientsImg.png"
import { Link } from 'react-router-dom'
function LandingPage() {
    const images=[img1,img2,img3,img4]
    const [index,setIndex]=useState(0)
    useEffect(()=>{
        //using setinterval inside usestate bcz componet renders every time state or prop changes 
        //when index will be updated each time it will cause re render and this set interval will start again if we dont use it inside usestate(  mulitple timers will start runing)
        //with use state it will run only once when compnent is mounted
        
        let interval=setInterval(()=>setIndex(prev=>(prev+1)%images.length),2000)
        //when component is un mounted return will be called 
        //un mounted means when component is removed from ui 
        //interval has id returned by setinterval 
        //clear interval to that id will stop setinterval function
        //we want to stop it when component is not appearing on ui.it is not necessary but good practise
        return (()=>clearInterval(interval))
    },[])
   
  return (
    <>
    <div className='relative'>
    <Navbar/>
    <div>
    <img src={images[index]} alt="" className='w-full h-100'/>
    </div>
    <div  className="text-5xl font-bold mt-5">Delivering Excellence</div>
    <div className='flex justify-center  gap-2 flex-wrap'>
        <LandingPageCard image={FreshIngredientsImg} title="Fresh and Healthy Ingredients"/>
        <LandingPageCard image={fastDeliveryimg} title="Fastest Delivery Ever For cheezious Khushian"/>
        <LandingPageCard image={fastestGrowingImg} title="Fastest Growing Brand of the Year"/>
        
    </div>
    <div className='text-center mt-10'>
        <Link to="/auth" className='bg-amber-700 text-white font-bold border p-3 rounded'>ORDER NOW</Link>
    </div>
    <Footer/>
    </div>
    </>
  )
}

export default LandingPage