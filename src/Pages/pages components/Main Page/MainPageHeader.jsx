import React from 'react'
import { Link, NavLink } from 'react-router'

export default function MainPageHeader() {
  return (
    <>
    <div className='d-flex'>
    <div className='flexed-container home-header d-flex justify-content-center position-relative'>

        <div className="header-content z-2 text-white d-flex flex-column align-items-center">

            <div className='fs-14px adasa-welcome-btn rounded-pill semi-trans-btn mb-2rem'>
                <div className='d-flex align-items-center gap-1'>
                    <span className='small-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                    <span className='big-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                    <span>مرحباً بك في عدسة</span>
                </div>
            </div>

            <h2 className='display-2 fw-bold header-title text-center mb-4'>اكتشف<span className='light-orange-text'> فن </span><br />التصوير الفوتوغرافي</h2>

            <p className='text-secondary fs-24px text-center mb-5'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>

            <div className="header-btns d-flex justify-content-center gap-3 w-100 mb-4rem flex-column flex-sm-row">

                <Link to="/BlogPage" className='explore-art-btn bg-orange text-white fw-semibold border-0 px-2rem py-3 rounded-pill text-decoration-none d-flex justify-content-center align-items-center'>
                    استكشف المقالات<span className='explore-art-arrow d-inline'><i className="fa-solid fa-arrow-left fw-lighter d-flex justify-content-center align-items-center"></i></span>
                </Link>
                <span className='know-more-btn text-white fw-semibold px-2rem py-3 rounded-pill border border-1 border-dark text-decoration-none d-flex justify-content-center align-items-center'>
                    <span className='ms-2'><i className="fa-solid fa-circle-info d-flex justify-content-center align-items-center"></i></span> اعرف المزيد
                </span>

            </div>

            <div className="header-info-grid w-100 row row-cols-2 row-cols-md-4 g-3">

                <div className='col'>
                    <div className='d-flex flex-column header-box align-items-center text-center w-100 p-3 rounded-24px border border-1 border-dark'>
                        <span className='dark-orange-text fs-4'><i className="fa-solid fa-newspaper"></i></span>
                        <span className='light-orange-text fs-3 fw-bold'>+50</span>
                        <span className='text-secondary fs-14px'>مقالة</span>
                    </div>
                </div>

                <div className='col'>
                    <div className='d-flex flex-column header-box align-items-center text-center w-100 p-3 rounded-24px border border-1 border-dark'>
                        <span className='dark-orange-text fs-4'><i className="fa-solid fa-users"></i></span>
                        <span className='light-orange-text fs-3 fw-bold'>+10ألف</span>
                        <span className='text-secondary fs-14px'>قارئ</span>
                    </div>
                </div>

                <div className='col'>
                    <div className='d-flex flex-column header-box align-items-center text-center w-100 p-3 rounded-24px border border-1 border-dark'>
                        <span className='dark-orange-text fs-4'><i className="fa-solid fa-folder-open"></i></span>
                        <span className='light-orange-text fs-3 fw-bold'>4</span>
                        <span className='text-secondary fs-14px'>تصنيفات</span>
                    </div>
                </div>

                <div className='col'>
                    <div className='d-flex flex-column header-box align-items-center text-center w-100 p-3 rounded-24px border border-1 border-dark'>
                        <span className='dark-orange-text fs-4'><i className="fa-solid fa-pen-nib"></i></span>
                        <span className='light-orange-text fs-3 fw-bold'>6</span>
                        <span className='text-secondary fs-14px'>كاتب</span>
                    </div>
                </div>
                

            </div>

            

        </div>

            <div className='position-absolute upper-left-glow'></div>
            <div className='position-absolute center-glow'></div>
            <div className='position-absolute bottom-right-glow'></div>
    </div>
    </div>
    </>
  )
}
