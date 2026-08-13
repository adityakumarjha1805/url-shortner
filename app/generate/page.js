"use client"
import React from 'react'
import "./generate.css"
import { useState } from 'react'
import Link from 'next/link'




const page = () => {
  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [generated, setgenerated] = useState("")

  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": url,
      "shorturl": shorturl
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        seturl("")
        setshorturl("")
        setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
        console.log(result)
        alert(result.message)
      })
      .catch((error) => console.error(error));
  }
  return (
    <div className='generate-hero'>
      <h2>Generate Your Short URL</h2>
      <div className="input">
        <input type="text" value={url} placeholder='Enter Your URL' onChange={e => { seturl(e.target.value) }} />
        <input type="text" value={shorturl} placeholder='Enter Your preferred short URL text' onChange={e => { setshorturl(e.target.value) }} />
        <button onClick={generate} className='generate-button'>Generate</button>

      </div>
      {generated && <code>
        Your Link is : <Link target='_blank' href={generated}>{generated}</Link>
      </code>}
    </div>
  )
}

export default page
