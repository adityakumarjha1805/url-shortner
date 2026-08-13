"use client"
import React from 'react'
import Image from 'next/image'
import "./about.css"

const page = () => {
  return (
    <div className='about-hero'>
      <div className="left-about-hero">
        <img src="/aboutpage2.png" alt="" />
      </div>
      <div className="right-about-hero">
        <h3 className='about-heading' >About Us </h3>
        <h2>About the Project</h2>
        <p className='about-para'>Our platform converts long URLs into short ,easy-to-share link. Whether you're sharing links on social media, emails, or documents, we make them clean and memorable.</p>
      </div>

    </div>
  )
}

export default page
