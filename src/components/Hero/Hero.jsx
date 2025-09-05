import React from 'react'
import './Hero.css'
import Header from '../Header/Header'


const Hero = () => {
  return (
    <div className='hero'>
        <div className="left-h">
            <Header/>
            
            {/* The beast add */}
            <div className='the-best-ad'>
              <div></div>
              <span>The best fitness club in the town</span>
            </div>

            {/* Hero Heading */}
            <div className="Hero-text">
              
            </div>

        </div>     
        
        <div className="right-h">Right Side</div>
    </div>
  )
}

export default Hero