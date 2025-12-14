
import './App.css'
import LandingPage from './pages/LandingPage'
import { Route,Routes } from 'react-router-dom'
import Step1 from './pages/Step1'
import Step2 from './pages/Step2'
import Step3 from './pages/Step3'
import Step4 from './pages/Step4'
import ReviewOrder from './pages/ReviewOrder'
import Payment from "./pages/Payment"
import AdminPanel from './pages/AdminPanel'

import AuthPage from './pages/AuthPage'
import OrderStatus from './pages/OrderStatus'

function App() {
  
  return (
    <>
    <Routes>
      <Route path='/' element={<LandingPage/>}></Route>
      <Route path="step1" element={<Step1/>}></Route>
      <Route path='step2' element={<Step2/>}></Route>
      <Route path="step3" element={<Step3/>}></Route>
      <Route path="step4" element={<Step4/>}></Route>
      <Route path="reviewOrder" element={<ReviewOrder/>}></Route>
      <Route path="payment" element={<Payment/>}></Route>
      <Route path="admin" element={<AdminPanel/>}></Route>
      <Route path="auth"  element={<AuthPage/>}></Route>
      <Route path="orderStatus/:orderId" element={<OrderStatus/>}></Route>
    </Routes>
    
    </>
  )
}

export default App
