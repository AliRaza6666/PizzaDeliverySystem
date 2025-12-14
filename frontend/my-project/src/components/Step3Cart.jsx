import React from 'react'
import { useDispatch } from 'react-redux'
import { addCheeze } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'
const Step3Cart = ({img,title}) => {
  const dispatch=useDispatch()
   const navigate=useNavigate()
  const handleClick=()=>{
     dispatch(addCheeze(title))
     navigate("/Step4")
    }
  return (

    <div className='w-80 hover:scale-105 transition-all duration-300' onClick={()=>handleClick()}>
    <img src={img} alt="" className='w-full rounded-2xl h-90' />
    <h1 className='font-bold text-2xl text-center mt-3'>{title}</h1>
    </div>
  )
}

export default Step3Cart