import React from 'react'
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <>
    <div className='notfound-page dark-orange-text text-decoration-none text-light d-flex justify-content-center align-items-center display-3 flex-column fw-bold'><span>NotFound </span><span><Link to="/" className="fw-semibold dark-orange-text">Back To Home Page</Link></span></div>
    </>
  )
}
