import React from 'react'
import logo from '../assets/logo-GdqARQRt.png'
import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return (
    
    <nav className="navbar navbar-expand-lg d-flex p-0 position-fixed top-0 z-3">
  <div className="mx-auto d-flex flexed-container nav-container justify-content-between justify-content-lg-end ">
    <Link className="navbar-brand text-white m-0 d-flex justify-content-center align-items-center gap-3" to="/">
        <div><img className='navLogo' src={logo} alt="" /></div>
        <div className='d-flex flex-column'>
            <span className='fs-5 fw-semibold lh-base'>عدسة</span>
            <span className='fs-12px light-orange-text'>عالم التصوير الفوتوغرافي</span>
        </div>
    </Link>
    <button className="navbar-toggler border-0 p-1" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse justify-content-center w-auto border-0" id="navbarNavDropdown">

      <div className=' border border-1 rounded-pill p-1 px-0 border-dark'>
        <ul className="navbar-nav fs-14px d-flex align-items-center flex-row justify-content-between">
        <li className="nav-item">
          <NavLink className="nav-link text-secondary fs-14px fw-medium" aria-current="page" to="/">الرئيسية</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-secondary fs-14px fw-medium" to="/BlogPage">المدونة</NavLink>
        </li>
        <li className="nav-item">
          <a className="nav-link text-secondary fs-14px fw-medium " href="">من نحن</a>
        </li>
      </ul>
      </div>

    </div>
    <div className='d-none justify-content-center align-items-center gap-3 d-lg-flex'>
        <span className='search-icon'><i className="fa-solid fa-magnifying-glass"></i></span>
        <NavLink className='text-white bg-orange reading-btn rounded-pill fw-medium' to="/BlogPage">ابدأ القراءة</NavLink>
    </div>
  </div>
</nav>

  )
}
