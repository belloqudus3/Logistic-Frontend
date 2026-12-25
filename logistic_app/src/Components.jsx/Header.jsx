import React from 'react'
import Navbar from './Navbar'
import Button from './button'

const Header = () => {
  return (
    <div className="bg-offwhite  fixed  top-0 left-0 w-full z-20 py-4 px-20 font-bold flex flex-row justify-between items-center">
        <h1 className="text-4xl text-navyblue transition-duration  300 hover:text-accent font-bold">E.B.L</h1>
        <Navbar />
        <select className=' border-none transition-duration-300 text-center hover:text-accent text-navyblue w-[120px]'>
            <option value="login" className="text-black ">Login</option>
            <option value="sign-up" className="text-black ">Sign-Up</option>
        </select>

    </div>
  )
}

export default Header