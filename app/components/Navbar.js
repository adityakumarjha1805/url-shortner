import React from 'react'
import Link from 'next/link'
import"./Navbar.css"

const Navbar = () => {
  return (
    <nav>
        <div className="logo">
            Bitlinks
        </div>
       <div className="navbar">
         <ul>
            <li><Link className='link' href="/">Home</Link></li>
            <li><Link className='link' href="/about">About Us</Link></li>
            <li><Link className='link' href="/generate">Shortner</Link></li>
            <li><Link className='link' href="/contact">Contact Us</Link></li>
            <li>
                <Link className='link linkbutton' href="/generate"><button>Try Now</button></Link>
                <Link className='link linkbutton' href="/github"><button>Github</button></Link>
            </li>
        </ul>
       </div>
    </nav>
  )
}

export default Navbar
