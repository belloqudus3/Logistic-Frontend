import React from 'react'
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome"
import {faBookOpen,faBullseye,faEye,faHandshake} from "@fortawesome/free-solid-svg-icons"

const About = () => {
  return (
    <section id="about" className=' font-inter bg-offwhite max-w-full mx-10 min-h-screen  mt-10 py-20 px-20 rounded-xl '>
      <FontAwesomeIcon icon={faBookOpen} className="text-accent mr-2 text-4xl"/>
      <h2 className='inline-block  font-Sans text-navyblue relative text-2xl font-bold  after:absolute after:bottom-0 after:left-0 after:bg-accent after:w-0  transition-all after:duration-300  after:h-[3px] hover:after:w-1/2'>ABOUT US</h2>
      <p className="text-navyblue mt-4">EBL is a professional logistics and transportation company committed to providing reliable,
efficient, and cost-effective supply chain solutions to businesses and individuals. We specialize
in the movement, handling, storage, and delivery of goods, ensuring that every shipment
reaches its destination safely, securely, and on schedule.
With a strong commitment to operational excellence, customer satisfaction, and continuous
improvement, we strive to simplify logistics operations and help our clients achieve their
business objectives.
We understand that effective logistics is essential to business success. That is why we combine
industry knowledge, dedicated personnel, efficient transportation solutions, and a customer-
focused approach to deliver services that our clients can depend on.</p>
    <div className='flex flex-row gap-x-4'>
            <div className="bg-white  max-w-1/2 max-h-screen  mt-10 py-20 px-10 rounded-xl">
                <FontAwesomeIcon icon={faEye} className="text-accent mr-2 text-4xl"/>
                <h3 className='inline-block group font-Sans text-navyblue relative text-2xl font-bold  after:absolute after:bottom-0 after:left-0 after:bg-accent after:w-0  transition-all after:duration-300  after:h-[3px] hover:after:w-1/2'>Our Vision</h3>
          <p className="text-navyblue mt-4">To become a unique and trusted logistics and transportation company, recognized for
    excellence, reliability, innovation, and outstanding customer service.</p>
            </div>
             <div className="bg-white mr-10 max-w-1/2  max-h-screen  mt-10 py-20 px-10 rounded-xl">
                <FontAwesomeIcon icon={faBullseye} className="text-accent mr-2 text-4xl"/>
                <h3 className='inline-block group  font-Sans text-navyblue relative text-2xl font-bold  after:absolute after:bottom-0 after:left-0 after:bg-accent after:w-0  transition-all after:duration-300  after:h-[3px] hover:after:w-1/2'>Our Mission</h3>
          <p className="text-navyblue mt-4">To provide a dynamic, dependable, affordable, and efficient logistics solutions that meet the
    evolving needs of our customers while maintaining the highest standards of safety,
    professionalism, and service delivery.</p>
            </div>
    
        </div>
            <div className='bg-white max-w-full  max-h-screen  mt-10 py-20 px-10 rounded-xl '>
                <FontAwesomeIcon icon={faHandshake} className="text-accent mr-2 text-4xl"/>
              <h3 className='inline-block  font-Sans text-navyblue relative text-2xl font-bold  after:absolute after:bottom-0 after:left-0 after:bg-accent after:w-0  transition-all after:duration-300  after:h-[3px] hover:after:w-1/2'>Our Core Values.</h3>
              <ul className='text-navyblue mt-5 flex flex-col gap-y-2 list-disc list-inside'>
                <li><span className='font-bold'>Reliability:</span> We deliver on our promises and remain committed to meeting customer
        expectations.</li>
                <li><span className='font-bold'>Integrity:</span> We conduct our business with honesty, transparency, and accountability.</li>
                <li><span className='font-bold'>Efficiency:</span> We continuously improve our processes to ensure timely and cost-effective services.</li>
                <li><span className='font-bold'>Customer Satisfaction:</span> Our customers are at the center of everything we do.</li>
                <li><span className='font-bold'>Safety & Security:</span> We prioritize the safe handling, transportation, and delivery of goods.</li>
                <li><span className='font-bold'>Professionalism:</span> We maintain high standards in our operations and business relationships</li>
              </ul>
            </div>
    </section>
  )
}

export default About