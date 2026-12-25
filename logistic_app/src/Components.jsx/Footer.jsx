import React from 'react'
import { useState,useEffect } from 'react'
import emailjs from '@emailjs/browser'
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome"
import{faPhone, faLocationDot,faGlobe, faEnvelope} from "@fortawesome/free-solid-svg-icons"

const Footer = () => {
    const [formData, SetFormDatta] = useState(
        {
            name: "",
            email: "",
            title: "",
            message: ""

        }
        
    )
   
    const [isSent, setIsSent] = useState(false)
     useEffect(()=>{
        if(isSent){
                console.log(isSent);
            };  [isSent]});
    const handleChange = (e)=>{
        const {name, value} = e.target;
        SetFormDatta((prev)=>({
            ...prev,
            [name]:value

        }));
    };
    const service_id = import.meta.env.VITE_SERVICE_ID;
    const template_id = import.meta.env.VITE_TEMPLATE_ID;
    const public_key = import.meta.env.VITE_PUBLIC_KEY;
    const classstyle = " text-black bg-white py-1 px-4 rounded w-[350px] my-2 outline-none placeholder:text-slate-500 "

    const handleSubmit = async (e) =>{
        try{
        e.preventDefault();
        await emailjs.send(
            service_id,
            template_id,
            formData,
            {
                publicKey : public_key,
                limitRate :{
                    id:"contact_us",
                    throttle: 5000,
                    
                },
            }
        );
            setIsSent(true);
           
            SetFormDatta({
                name: "",
                email: "",
                title: "",
                message: ""
            });
          
            setTimeout(()=>{
                setIsSent(false);
            }, 5000);


        } catch(error){
            console.error("Email Sending Failed",error);
        }
        



    }
  return (
    <footer className="max-w-full px-10 pt-10  text-white font-inter max-h-screen  bg-navyblue  mt-10 ">
       
        <div className='flex flex-row justify-between w-full mt-5'>
            <div className="text-md">
                
                <h2 className="text-lg font-Sans text-accent transition-all duration-400 hover:text-white font-bold">Contact Information</h2>
                <p className='mt-5'><FontAwesomeIcon icon={faLocationDot}></FontAwesomeIcon>Office Address: www.ebl.com</p>
                <p><FontAwesomeIcon icon={faPhone}></FontAwesomeIcon>Telephone:+2347065604122</p>
                <p><FontAwesomeIcon icon={faEnvelope}></FontAwesomeIcon>Email: earlybirdlogistics@ebl.com</p>
                <p><FontAwesomeIcon icon={faGlobe}></FontAwesomeIcon>Website: www.earlybird.com</p>
                <h1 className='text-xl font-extrabold mt-10'>EARLY BIRD LOGISTICS LTD</h1>
                <p className='italic'>Advancing Businesses. Delivering Excellence Every Mile.</p>
                 <h1 className="text-6xl text-accent transition-duration  300 hover:text-white font-bold">E.B.L</h1>
            </div>
            <div className='text-md'>
                <h2 className='text-lg font-Sans text-accent transition-all duration-400 hover:text-white font-bold'>Navigation Links</h2>
                <ul className='flex flex-col gap-y-4 mt-5 transition-all duration-300'>
                <li><a href="/" className='hover:text-accent'>Home</a></li>
                <li><a href="#about" className='hover:text-accent'>About</a></li>
                <li><a href="#services" className='hover:text-accent'>Services</a></li>
                <li><a href="why" className='hover:text-accent'>Why Choose us</a></li>
                </ul>
            </div>
            <div className=" text-md ">
                <h2 className='text-lg font-Sans text-accent transition-all duration-400 hover:text-white font-bold'>Get in Touch</h2>
                <form onSubmit={handleSubmit} className='mt-5'>
                    <label htmlFor='name' className='text-gray-300'>Full Name</label><br></br>
                    <input type="text"
                     name = "name"
                     value = {formData.name}
                     onChange={handleChange}
                     placeholder='Enter your full name.'
                     className={classstyle}
                     required
                     />
                     <br></br>
                     <label htmlFor='email'className='text-gray-300'>Email</label><br></br>
                    <input type="email"
                    name = "email"
                    value = {formData.email}
                    onChange={handleChange}
                     placeholder='Enter your email.'
                     className={classstyle}
                     required
                     />
                     <br></br>
                     <label htmlFor='title'className='text-gray-300'>Subject</label><br></br>
                    <input type="text"
                    name = "title"
                    value = {formData.title}
                    onChange={handleChange}
                     placeholder='Subject.'
                     className={classstyle}
                     required
                     />
                     <br></br>
                     <label htmlFor='message' className='text-gray-300'>Message</label><br></br>
                    <textarea type="text"
                    name = "message"
                    value = {formData.message}
                    onChange={handleChange}
                    placeholder='Describe the service you want...'
                    className={classstyle}
                    required
                     ></textarea>

                     

                     <br></br>
                    <input type='submit' value="Send" className="bg-accent text-background transition-color duration 500 hover:bg-background hover:text-accent relative z-10 rounded py-2 px-6 "/>
                    {isSent && <p className='text-accent'>Message Sent Successfully</p>}

                </form>
            </div>

        </div>
        <div className="border-t border-gray-600 mt-4 py-4 w-full text-center text-gray-400">
            @copyright 2026 Early Bird Logistics Ltd. All Rights Reserved.
        </div>
    </footer>
  )
}

export default Footer