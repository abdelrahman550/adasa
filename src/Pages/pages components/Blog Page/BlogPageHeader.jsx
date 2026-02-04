import React from 'react'
import { Link } from 'react-router'

export default function BlogPageHeader() {
  return (
    <>
    <div className='d-flex'>
    <div className='flexed-container blog-header d-flex justify-content-center position-relative overflow-hidden'>

        <div className="header-content z-2 text-white d-flex flex-column align-items-center">

            <div className='fs-14px adasa-welcome-btn rounded-pill semi-trans-btn mb-2rem'>
                <div className='d-flex align-items-center gap-1'>
                    <span className='small-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                    <span className='d-flex align-items-center dark-orange-text'><i className="fa-regular fa-newspaper"></i></span>
                    <span className='dark-orange-text'>مدونتنا</span>
                </div>
            </div>

            <h2 className='display-4 fw-bold header-title text-center mb-4'>استكشف <span className='light-orange-text'> مقالاتنا </span><br /></h2>

            <p className='text-secondary fs-5 text-center mb-0'>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>
            <div className='position-absolute left-glow'></div>
            <div className='position-absolute right-glow'></div>
    </div>
    </div>
    </>
  )
}
