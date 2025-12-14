import React from 'react'
import fastDeliveryimg from "../assets/fastDeliveryimg.png"
const LandingPageCard = ({image,title}) => {
  return (
    <>
      <div className='w-100 mt-5'>
        <img src={image} alt="" className='w-100' />
        <h1 className='text-2xl font-bold text-center mt-2'>{title}</h1>
      </div>
    </>
  )
}

export default LandingPageCard
