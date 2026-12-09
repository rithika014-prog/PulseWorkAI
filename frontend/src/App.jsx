import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/Dashboard'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import { Routes, Route } from 'react-router-dom'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'
import AIChatbot from './components/aiChatBot'

const App = () => {
  return (
    <>
    <Navbar/>
    <div className="flex">
      <Sidebar/>
      <Routes>
        <Route path="/" element={<DashBoard/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/students" element={<Students/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/crash" element={<Crash/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/aiChatBot" element={<AIChatbot/>}/>
      </Routes>
      {/* <Counter/> */}
    </div>
    <Footer/>
    {/* <Login/> */}
    {/* <UserInput/> */}
    </>
  )
}
export default App