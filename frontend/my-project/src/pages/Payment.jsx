import React, { useState } from 'react'
import mainlogo from "../assets/mainlogo.png"
import { useSelector } from 'react-redux'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Payment = () => {
  const [payment, SetPayment] = useState(false)
  const items = useSelector((state) => state.cart.items)
  const userName = useSelector((state) => state.user.name)
  const navigate = useNavigate()
  const handleClick = async () => {



    try {
      const orderId = Math.floor(1000 * Math.random())
      toast.success("Payment Successfull")
      toast.success("Your Order was placed")
      
      navigate(`/OrderStatus/${orderId}`)
      await axios.post("http://localhost:5000/createOrder", {
        name: userName,
        pizza: items[0].pizza,
        sauce: items[0].sauce,
        cheeze: items[0].cheeze,
        veggies: items[0].veggies,
        orderId: orderId
      })
    
      
    }
    catch(error) {
      console.log("error while creating order after payment from frontend",error)
    }
  }
  return (
    <>
      <div className='bg-gray-400 h-screen'>
        {payment == false && <><div className=''>
          <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
        </div>
          <div className='flex justify-center items-center mt-24'>
            <div className='flex bg-white rounded-2xl flex-col min-w-110  justify-center items-center gap-7 p-5'>
              <h1 className='text-2xl '>Payment Summary</h1>
              <div className='flex justify-between w-96 border p-5 rounded'>
                <h2 className='font-bold text-2xl'>Total Bill</h2>
                <p className='text-green-500 font-bold text-2xl'>$200</p>

              </div>
              <button className='border p-2 rounded bg-green-500 text-white w-96' onClick={() => SetPayment(true)}>Pay Now</button>
            </div>
          </div></>}
        {payment && <><div className=''>
          <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
        </div>
          <div className='flex justify-center items-center mt-24'>
            <div className='flex bg-white rounded-2xl flex-col min-w-110   gap-7 p-5'>
              <h1 className='text-2xl text-center font-bold'>Payment</h1>
              <div>
                <h2>Bank Name</h2>
                <div className='border rounded'>
                  <input type="text" className='w-full p-2' />
                </div>
              </div>
              <div>
                <h2>Account Number</h2>
                <div className='border rounded'>
                  <input type="text" className='w-full p-2' />
                </div>
              </div>
              <button className='border p-2 rounded bg-green-500 text-white w-98 text-center' onClick={() => handleClick()}>Pay Now</button>
            </div>
          </div></>}

      </div>

    </>

  )
}

export default Payment