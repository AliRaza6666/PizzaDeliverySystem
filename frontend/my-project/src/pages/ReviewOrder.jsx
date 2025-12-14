import React from 'react'
import mainlogo from "../assets/mainlogo.png"
import cartImg from "../assets/cartImg.svg"
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
const ReviewOrder = () => {
  const items=useSelector((state)=>state.cart.items)
  console.log(items)
  return (
    <>
     <div className='bg-linear-to-b from-orange-50 to-yellow-100 min-h-screen relative'>
        <div className='flex justify-between'>
          <img src={mainlogo} alt="" className='w-40 h-10 ml-4 mt-4' />
          
        </div>

        <h1 className='ml-10 mt-5  text-center text-5xl font-extrabold text-orange-700'>Review Your Order</h1>
        <div className='flex justify-center items-center '>
            <div className='my-5 rounded-xl max-h-80 overflow-y-auto p-1'>
                <table className='text-black '>
                    <thead>
                        <tr className='font-bold bg-amber-400 '>
                            <th className=' py-2  px-5 w-30'>index</th>
                            <th className=' py-2 px-5 w-30 '>Pizza Name</th>
                            <th className=' py-2 px-5 w-30 '>Sauce</th>
                            <th className=' py-2 px-5 w-30 '>Cheeze</th>
                            <th className=' py-2 px-5 w-60 '>Veggies</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((e,index)=>{
                          return  <tr  key={index} className='border'>
                            <td className='text-center'>{index+1}</td>
                            <td className='text-center'>{e.pizza}</td>
                            <td className='text-center'>{e.sauce}</td>
                            <td className='text-center'>{e.cheeze}</td>
                            <td className='text-center'>{e.veggies?.join(" , ")}</td>
                        </tr>
                        })}
                       
                        
                    </tbody>
                </table>
            </div>

        </div>
        <div className='text-right fixed bottom-10 right-0'>
        
          <Link to='/payment'className='border px-5 py-3 text-2xl font-bold bg-green-500 hover:bg-amber-600 text-white rounded' >Proceed To Payment</Link>
          
        </div>
      </div>
    </>
    
  )
}

export default ReviewOrder