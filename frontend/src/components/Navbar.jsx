import React from 'react'
import { Link } from 'react-router-dom'

function Navbar(){
    return(
        <nav className="bg-blue-500 text-2xl p-4 text-white">
            <h1 className="text-xl font-bold">student Management System</h1>
            <Link to="/login" className="mt-3">Login</Link>
            <br />
            <Link to="/register" className="hover:underline">Register</Link>
            <br />
            
        </nav>
    )
}

export default Navbar