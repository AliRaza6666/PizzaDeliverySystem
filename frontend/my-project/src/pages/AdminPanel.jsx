import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom'
import mainlogo from "../assets/mainlogo.png"
const AdminPanel = () => {
  const [logIn,setLogIn]=useState(false)
  const [pizza, setPizza] = useState([])
  const [sauces, setSauces] = useState([])
  const [cheeze, setCheeze] = useState([])
  const [addPizza, setAddPizza] = useState(false)
  const [addCheeze, setAddCheeze] = useState(false)
  const [addSauce, setAddSauce] = useState(false)
  const [name,setName]=useState("")
  const [file,setFile]=useState(null)
  const [refresh,setRefresh]=useState(false)
  const [adminName,setAdminName]=useState("")
  const [adminPassword,setAdminPassword]=useState("")
  const [orders,setOrders]=useState([])
  const navigate=useNavigate()
  const statuses=["Order Recieved","Preparing","Baking","Out For Delivery","Delivered"]
  
  const changeStatus=async(orderId,index)=>{
    const currentIndex=statuses.indexOf(orders[index].status)
    if(currentIndex+1<statuses.length){
          try{
      
      const payload={
        "orderId":orderId,
        "status":statuses[currentIndex+1]
      }
    
      let order=await axios.patch("http://localhost:5000/updateStatus",payload)
      setOrders(prev=>{
        const updated=[...prev];
        
        updated[index].status=statuses[currentIndex+1]
        return updated
      })
   }
   catch{
     console.log("error while changing satus")
   }

    }
  }
  
  const handleAddPizza = () => {
    setAddPizza(true)
  }
  const handleAddCheeze = () => {
    setAddCheeze(true)
  }
  const handleAddSauce = () => {
    setAddSauce(true)
  }
  const handleUpload = async(type) => {
    setAddCheeze(false)
    setAddPizza(false)
    setAddSauce(false)
    
    setFile(null)
    setName("")
    const formData = new FormData()
    formData.append("name",name)
    formData.append("file",file)
    
    const url = {
      pizza: "http://localhost:5000/addPizza",
      cheeze: "http://localhost:5000/addCheeze",
      sauce: "http://localhost:5000/addSauce"
    }[type];
    await axios.post(url,formData)
    setRefresh(prev=>!prev)
    
  }
  useEffect(() => {
    const fetchData = async () => {
      try {
        const pizza = await axios.get("http://localhost:5000/getAllPizza")
        const cheeze = await axios.get("http://localhost:5000/getAllCheeze")
        const sauces = await axios.get("http://localhost:5000/getAllSauces")
        const orders= await axios.get("http://localhost:5000/getAllOrders")
        setPizza(pizza.data)
        setCheeze(cheeze.data)
        setSauces(sauces.data)
        setOrders(orders.data)
        console.log(orders.data)
      }
      catch (err) {
        console.log(err)
      }
    }
    fetchData()
  }, [refresh])
  const handleSubmit=async()=>{
    try{
       let res=await axios.post("http://localhost:5000/checkAdmin",{"name":adminName,"password":adminPassword})
       if(res.data==true){
          setLogIn(true)

       }
       else{
        alert("invalid credentials")
       }

    }
    catch{
       alert("error while checking user logged in or not")
    }
  }

  return (
    <>
    {logIn && <div className="bg-gray-400 min-h-screen p-5 ">
      <div className='mt-2 ml-5'>
            <img src={mainlogo} alt="" className='w-40    h-10 '/></div>
        <div className="text-center mt-5 text-4xl font-bold">Cheezious Admin Panel </div>
        <div className="text-3xl font-bold m-5 ">Inventory For Cheezious</div>
        <div className="flex justify-center items-center gap-14">
          <div className="flex flex-col  justify-center items-center mt-5  bg-white rounded w-[350px]">

            <h2 className="text-2xl font-semibold text-center py-2 mt-2 ">Availaible Pizzas</h2>
            <div className="flex flex-col gap-1 max-h-70 overflow-auto w-[90%]">
            {pizza.map((e, index) => {
              return <div key={index} className="flex gap-5 justify-between items-center border w-[90%] text-center p-2 rounded mt-2">
                <p>{index + 1}</p>
                <div>{e.name}</div>
              </div>
            })}
            </div>
            <button className="border  w-[90%] p-2 m-3 bg-green-600 rounded text-white" onClick={() => handleAddPizza()}>Add Pizza</button>
          </div>

          {addPizza && <div className="w-96 bg-white  flex flex-col p-5 gap-5 fixed top-1/3 left-1/3 rounded">
            <h2 className="text-2xl text-center">Add New Pizza</h2>
            <div><label htmlFor="">Name</label>
              <div className="border rounded">
              <input type="text" className="w-full" onChange={(e)=>setName(e.target.value)}/></div>
            </div>
            <input type="file" className="border p-2 w-24  bg-gray-200 font-semibold " onChange={(e)=>setFile(e.target.files[0])} />
            <div className="text-center ">
              <button className="bg-orange-500 p-3 rounded text-white" onClick={() => handleUpload("pizza")}>Upload</button>
            </div>
          </div>}



          <div className="flex flex-col  justify-center items-center mt-6   bg-white rounded w-[350px]">
            <h2 className="text-2xl font-semibold text-center py-5">Availaible Cheezes</h2>
            <div className="flex flex-col gap-1 max-h-70 overflow-auto w-[90%]">
            {cheeze.map((e, index) => {
              return <div key={index} className="flex gap-5 justify-between items-center border w-[90%] text-center p-2 rounded mt-2">
                <p>{index + 1}</p>
                <div>{e.name}</div>
              </div>
            })}
            </div>
            <button className="border  w-[90%] p-2 m-3 bg-green-600 rounded text-white" onClick={() => handleAddCheeze()}>Add Cheeze</button>
          </div>
          {addCheeze && <div className="w-96 bg-white  flex flex-col p-5 gap-5 fixed left-1/3 top-1/3 rounded">
            <h2 className="text-2xl text-center">Add New Cheeze</h2>
            <div><label htmlFor="">Name</label>
              <div className="border rounded">
                <input type="text" className="w-full" onChange={(e)=>setName(e.target.value)}/></div>
            </div>
            <input type="file"className="border p-2 w-24  bg-gray-200 font-semibold" onChange={(e)=>setFile(e.target.files[0])}/>
            <div className="text-center ">
              <button className="bg-orange-500 p-3 rounded text-white" onClick={() => handleUpload("cheeze")}>Upload</button>
            </div>



          </div>}
          <div className="flex flex-col  justify-center items-center mt-6  bg-white rounded w-[350px] ">
            <h2 className="text-2xl font-semibold text-center py-5">Availaible Sauces</h2>
            <div className="flex flex-col gap-1 max-h-70 overflow-auto w-[90%]">
            {sauces.map((e, index) => {
              return <div key={index} className="flex gap-5 justify-between items-center border w-[90%] text-center p-2 rounded mt-2">
                <p>{index + 1}</p>
                <div>{e.name}</div>
              </div>
            })}
            </div>
            <button className="border  w-[90%] p-2 m-3 bg-green-600 rounded text-white" onClick={() => handleAddSauce()}>Add Sauce</button>
          </div>

        </div>
        {addSauce && <div className="w-96 bg-white  flex flex-col p-5 gap-5 fixed rounded top-1/3 left-1/3">
          <h2 className="text-2xl text-center">Add New Sauce</h2>
          <div><label htmlFor="">Name</label>
            <div className="border rounded">
              <input type="text" className="w-full" onChange={(e)=>setName(e.target.value)}/></div>
          </div>
          <input type="file" className="border p-2 w-24  bg-gray-200 font-semibold" onChange={(e)=>setFile(e.target.files[0])}/>
          <div className="text-center ">
            <button className="bg-orange-500 p-3 rounded text-white" onClick={() => handleUpload("sauce")}>Upload</button>
          </div>

          

        </div>
           
        }
       <div className="text-4xl font-bold m-5">
        Orders
       </div>
        <table className="min-w-full bg-white">
  <thead>
    <tr>
      <th className="py-2 px-4 border">Order ID</th>
      <th className="py-2 px-4 border">Customer Name</th>
      <th className="py-2 px-4 border">Pizza</th>
      <th className="py-2 px-4 border">Cheeze</th>
      <th className="py-2 px-4 border">Sauce</th>
      <th className="py-2 px-4 border">Veggies</th>
      <th className="py-2 px-4 border">Status</th>
    </tr>
  </thead>
  <tbody>
    {orders.map((e,index)=>{
       return <tr key={index}>
        <td className="py-2 px-4 border">{e.orderId}</td>
        <td className="py-2 px-4 border">{e.name}</td>
        <td className="py-2 px-4 border">{e.pizza}</td>
        <td className="py-2 px-4 border">{e.sauce}</td>
        <td className="py-2 px-4 border">{e.cheeze}</td>
        <td className="py-2 px-4 border">{e.veggies.join(", ")}</td>
        <td className="py-2 px-4 border flex justify-between">
          <p >{e.status}</p>
          <button className="bg-green-700 border p-2 text-white rounded" onClick={()=>changeStatus(e.orderId,index)}>edit</button>
          </td>
      </tr>
  
    })}
     
  </tbody>
</table>

      
      </div>
      
      }
      {logIn==false && <div className="bg-slate-400 flex justify-center items-center min-h-screen">
            <div className='w-96 bg-white flex flex-col p-3 rounded'>
            <h1 className='text-center font-bold text-2xl'>Welcome Back</h1>
 
            <label htmlFor="">Name</label>
            <div className='border rounded'>
            <input type="text" className='w-full p-1' onChange={(e)=>setAdminName(e.target.value)}/></div>
            <label htmlFor="">Password</label>
            <div className='border rounded'>
            <input type="text" className='w-full p-1' onChange={(e)=>setAdminPassword(e.target.value)}/>
            </div>
            <button className='p-2 border bg-green-600 my-5 rounded text-white' onClick={()=>handleSubmit()}>
                Submit
            </button>
            </div>
            </div>}
      
      
    </>
  );
};

export default AdminPanel;
