import React from 'react'
import Image from 'next/image'
import Link from 'next/link'



const page = () => {
  return (
    <div className="hero">
      <div className="left-hero">
<div className="head-para">
  <h3>The best URL Shortner in the Market</h3>
  <p>We are the most straightfoward URL Shortner in the world</p>
  <div className="return-button">
    <Link className='return-link' href="/generate"><button className='return-button2'>Try Now</button></Link>
    <Link className='return-link' href="/github"><button className='return-button2'>Github</button></Link>
  </div>

</div>

      </div>
      <div className="right-hero">
        <img src="/vector2.png" alt="" />
      </div>
    </div>
    
    
   
  )
}

export default page
