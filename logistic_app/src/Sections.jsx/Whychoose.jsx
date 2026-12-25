import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons'

const Whychoose = () => {
  return (
    <section id="why" className=' max-w-full min-h-screen font-Sans py-20 px-20 mt-10 mx-10 rounded-xl bg-offwhite text-navyblue'>
        <FontAwesomeIcon icon={faShieldHalved} className=' text-4xl mr-2 text-accent'/>
         <h2 className='inline-block font-inter text-navyblue relative text-2xl font-bold  after:absolute after:bottom-0 after:left-0 after:bg-accent after:w-0  transition-all after:duration-300  after:h-[3px] hover:after:w-1/2'>WHY CHOOSE US?</h2>
        <p className='mt-10 text-lg'>At Early Bird Logistics Ltd, we believe that logistics is more than moving goods from one location to another. It is about building trust, creating value, and providing dynamic solutions that keep businesses moving.</p>
        <p className='mt-10 text-lg'>Our competitive strengths include:</p>
        <ul className='mt-5 text-lg list-disc list-inside'>
            <li>Reliable and timely delivery services.</li>
            <li>Competitive and transparent pricing.</li>
            <li>Professional and dedicated personnel.</li>
            <li>Flexible logistics solutions tailored to customer needs.</li>
            <li>Commitment to cargo safety and security.</li>
            <li>Effective communication and customer support.</li>
            <li>Strong focus on quality and operational efficiency.</li>
        </ul>
        <h3 className='text-lg font-Sans font-bold mt-5'>OUR COMMITMENT TO QUALITY</h3>
        <p className='text-lg mt-3'>We are committed to maintaining high standards across every aspect of our operations. From shipment coordination to final delivery, we focus on accuracy, accountability, safety, and continuous service improvement.
            Our goal is to build long-term relationships with our clients by consistently delivering services that meet and exceed expectations.
        </p>
        <h3 className='text-lg font-Sans font-bold mt-5'>HEALTH, SAFETY AND ENVIRONMENT</h3>
        <p className='text-lg mt-3'>We recognize the importance of maintaining safe working environments and responsible business practices. We aim to promote workplace safety, responsible cargo handling, proper transportation procedures, and environmentally conscious logistics operations.</p>
        <h3 className='text-lg font-Sans font-bold mt-5'>OUR CLIENTS AND PARTNERS</h3>
        <p className='mt-3 text-lg'>We aim to serve a broad range of industries, including:</p>
        <ul className='mt-5 text-lg list-disc list-inside'>
            <li>Manufacturing and industrial companies.</li>
            <li>Oil and gas businesses.</li>
            <li>Construction and engineering companies.</li>
            <li>Retail and wholesale businesses.</li>
            <li>Importers and exporters.</li>
            <li>Government and private institutions.</li>
            <li>Small, medium, and large-scale enterprises.</li>
        </ul>
        <h3 className='text-lg font-Sans font-bold mt-5'>OUR BUSINESS PHILOSOPHY</h3>
        <p className='text-lg mt-3'> At EBL Ltd, we believe that every delivery represents a promise kept to our customers. We are dedicated to honoring that promise through reliability, professionalism, transparency, and a commitment to excellence.
        At EBL, your cargo is our responsibility, and your satisfaction is our priority.
</p>
    </section>
  )
}

export default Whychoose