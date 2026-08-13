import React from 'react'
import "./contact.css"

const page = () => {
  return (
    <div className="contact-hero">
      <div className="left-contact-hero">
        <h2>Get In Touch</h2>
        <p>Have questions, feedback, or need support? We'd love to hear <br /> from you. Reach out us anytime!</p>
        <div className="info">
          <div className="email">Email <br />support@bitlinks.com</div>
        <div className="phone">Phone <br />+91 9798306875 </div>
        </div>
      
      </div>
      <div className="right-contact-hero">
        <img className='contact-image' src="/contactpage2.png" alt="" />
      </div>
    </div>
  )
}

export default page
