import React from 'react'
import Header from '../Components.jsx/Header'
import Button from "../Components.jsx/button"

function Hero() {
  return (
    <section id="hero" className="bg-[url('/Images/hero.jpg')] relative  bg-cover bg-center bg-no-repeat h-screen ">
        
        <div className="absolute inset-0 bg-black/70 "></div>
        <Header />
        <div className="flex flex-col text-white  font-inter relative top-50 items-center"> 
             <h1 className=" text-5xl font-Sans font-extrabold text-center">Welcome to<br></br> Early Bird Logistics (E.B.L)</h1>
            <p className="italic mt-4 font-bold text-accent">...borderless logistics solutions.</p>
        <div className="flex flex-row mt-15 gap-x-6">
             <Button text="Book Delivery" locate="#login"/>
             <Button text="Contact Us" locate="#contact"/>
        </div>
       
       
        </div>
    

      
    </section>
  )
}

export default Hero;