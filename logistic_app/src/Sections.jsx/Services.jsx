import React from 'react'

const Services = () => {
  return (
    <section id="services" className="bg-offwhite max-w-full font-inter mx-10 min-h-screen  mt-10 py-20 px-20 rounded-xl ">
        <h2 className='inline-block font-Sans text-navyblue relative text-2xl font-bold  after:absolute after:bottom-0 after:left-0 after:bg-accent after:w-0  transition-all after:duration-300  after:h-[3px] hover:after:w-1/2'>OUR SERVICES</h2>
        <p className="text-navyblue mt-4">We offer a comprehensive range of logistics and transportation services, including:</p>
       <div className='grid md:grid-cols-2 gap-6 w-full' loading="lazy">
            
                <div className="relative flex flex-col group overflow-hidden mt-10 rounded-2xl h-[300px] min-w-1/2">
                    <img src="/Images/Airport.jpg" alt="Airport-Image" className='absolute object-cover object-center inset-0 h-full w-full'></img>
                    <div className='absolute inset-0 h-0 bg-black/0  transition-all duration-300 group-hover:bg-black/50 group-hover:h-full'>
                    
                    </div>
                    <div className='absolute inset-0 h-full flex flex-col items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100 px-4'>
                        <p className='text-center mt-4'>We provide personalized airport assistance, including meet-and-greet services, priority coordination, and seamless travel support to ensure a smooth, comfortable, and stress-free airport experience.</p>
                    </div>
                    
                 <h3 className=' absolute bottom-8  bg-offwhite py-2 px-4 text-xl mt-5 text-navyblue group-hover:opacity-0 font-bold'>Airport Protocols</h3>   
                </div>
                
                
            
           
                <div className="relative flex flex-col group overflow-hidden mt-10 rounded-2xl h-[300px] min-w-1/2">
                    <img src="/Images/Supplychain.jpg" alt="Road-Transport-Image" className='absolute object-cover object-center inset-0 h-full w-full'></img>
                    <div className='absolute inset-0 h-0 bg-black/0  transition-all duration-300 group-hover:bg-black/50 group-hover:h-full'>
                    
                    </div>
                    <div className='absolute inset-0 h-full flex flex-col items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100 px-4'>
                        <p className='text-center mt-4'>We deliver efficient supply chain solutions, helping businesses streamline transportation, warehousing, inventory management, and distribution to ensure seamless operations, timely deliveries, and improved overall efficiency.</p>
                    </div>
                    
                    <h3 className=' absolute bottom-8  bg-offwhite py-2 px-4 text-xl mt-5 text-navyblue group-hover:opacity-0 font-bold'>Supply Chain Management</h3>   
                </div>
                <div className="relative flex flex-col group overflow-hidden mt-10 rounded-2xl h-[300px] min-w-1/2">
                    <img src="/Images/Rental.jpg" alt="Road-Transport-Image" className='absolute object-cover object-center inset-0 h-full w-full'></img>
                    <div className='absolute inset-0 h-0 bg-black/0  transition-all duration-300 group-hover:bg-black/50 group-hover:h-full'>
                    
                    </div>
                    <div className='absolute inset-0 h-full flex flex-col items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100 px-4'>
                        <p className='text-center mt-4'>We provide reliable rental solutions for a wide range of vehicles and equipment, including cars, boats, trucks, forklifts, cranes, and other specialized machinery, catering to diverse transportation, construction, and operational needs.</p>
                    </div>
                    
                    <h3 className=' absolute bottom-8  bg-offwhite py-2 px-4 text-xl mt-5 text-navyblue group-hover:opacity-0 font-bold'>Rental Services</h3>   
                </div>
                <div className="relative flex flex-col group overflow-hidden mt-10 rounded-2xl h-[300px] min-w-1/2">
                    <img src="/Images/Consult.jpg" alt="Road-Transport-Image" className='absolute object-cover object-center inset-0 h-full w-full'></img>
                    <div className='absolute inset-0 h-0 bg-black/0  transition-all duration-300 group-hover:bg-black/50 group-hover:h-full'>
                    
                   </div>
                    <div className='absolute inset-0 h-full flex flex-col items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100 px-4'>
                        <p className='text-center mt-4'>We provide strategic advisory support to start-ups, offering expert guidance on business planning, logistics operations, resource management, and growth strategies to help emerging businesses build efficient operations and achieve sustainable growth.</p>
                    </div>
                    
                    <h3 className=' absolute bottom-8  bg-offwhite py-2 px-4 text-xl mt-5 text-navyblue group-hover:opacity-0 font-bold'>Consultancy</h3>   
                </div>
                <div className="relative flex flex-col group overflow-hidden mt-10 rounded-2xl h-[300px] min-w-1/2">
                    <img src="/Images/RoadTrans.jpg" alt="Road-Transport-Image" className='absolute object-cover object-center inset-0 h-full w-full'></img>
                    <div className='absolute inset-0 h-0 bg-black/0  transition-all duration-300 group-hover:bg-black/50 group-hover:h-full'>
                    
                   </div>
                    <div className='absolute inset-0 h-full flex flex-col items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100 px-4'>
                        <p className='text-center mt-4'>We provide dependable road transportation services for commercial goods, cargo, and general merchandise, ensuring safe handling, efficient delivery, and timely movement of goods to their intended destinations.</p>
                    </div>
                    
                    <h3 className=' absolute bottom-8  bg-offwhite py-2 px-4 text-xl mt-5 text-navyblue group-hover:opacity-0 font-bold'>Road Transportation</h3>   
                </div>
        </div>
    </section>
  )
}

export default Services