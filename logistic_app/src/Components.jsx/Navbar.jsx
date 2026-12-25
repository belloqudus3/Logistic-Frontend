import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-transparent">
        <ul className="text-navyblue font-bold flex flex-row gap-x-10 items-center">
            <li><a href="/" className="transition-duration 300 hover:text-accent">Home</a></li>
            <li><a href="#about" className="transition-duration 300 hover:text-accent">About</a></li>
            <li><a href="#services" className="transition-duration 300 hover:text-accent">Services</a></li>
            <li><a href="#why" className="transition-duration 300 hover:text-accent">Why Choose Us</a></li>
            
        </ul>
    </nav>
  )
}

export default Navbar