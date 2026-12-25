import React from 'react'
import Hero from './Sections.jsx/Hero'
import About from './Sections.jsx/About'
import Services from './Sections.jsx/Services'
import Whychoose from './Sections.jsx/Whychoose'
import Footer from './Components.jsx/Footer'


const Page = () => {
  return (
    <div className='max-w-full '>
      <Hero />
      <About/>
      <Services/>
      <Whychoose/>
      <Footer/>
    

    </div>
  )
}

export default Page