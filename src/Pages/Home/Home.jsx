import React from 'react'
import Hero from '../../Components/Home/Hero'
import Services from '../../Components/Home/Services'
import Projects from '../../Components/Home/Projects'
import ContactHero from '../../Components/Contact/ContactHero'
import Testimonial from '../../Components/Contact/Testimonial'

function Home() {
  return (
    <div>
        <Hero />
        <Services/>
        <Projects/>
        <ContactHero/>
        <Testimonial/>
        
    </div>
  )
}

export default Home