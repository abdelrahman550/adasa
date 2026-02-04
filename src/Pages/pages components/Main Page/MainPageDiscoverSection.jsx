import React from 'react'

export default function MainPageDiscoverSection() {
  return (
    <div className='d-flex home-discover-section border-bottom border-1 border-dark'>

        <div className="flexed-container">

            <div className="home-discover-title d-flex flex-column justify-content-center align-items-center mb-5">

                <div className='fs-14px rounded-pill semi-trans-btn mb-2rem d-flex justify-content-center'>
                    <div className='d-flex align-items-center gap-1 justify-content-center'>
                        <span className='small-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                        <span className='big-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                        <span className='light-orange-text fw-medium'>التصنيفات</span>
                    </div>
                </div>

                <h2 className='text-light display-4 fw-semibold mb-0'>استكشف حسب الموضوع</h2>

                <p className='mt-3 text-secondary fs-5 mb-0'>اعثر على محتوى مصمم حسب اهتماماتك</p>

            </div>

            <div className="home-discover-content">

                <div className="row row-cols-2 row-cols-md-4 g-4">

                    <div className='col'>
                        <div className='d-flex flex-column discover-box align-items-start text-center w-100 p-4 rounded-4 border border-1 border-dark position-relative'>
                            <span className='semi-trans-icon mb-3'><i className="fa-solid fa-sun"></i></span>
                            <span className='text-light fs-5 fw-bold mb-1'>إضاءة</span>
                            <span className='text-secondary fs-14px'>3 مقالة</span>

                            <span className='discover-left-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                        </div>
                    </div>

                    <div className='col'>
                        <div className='d-flex flex-column discover-box align-items-start text-center w-100 p-4 rounded-4 border border-1 border-dark position-relative'>
                            <span className='semi-trans-icon mb-3'><i className="fa-solid fa-user"></i></span>
                            <span className='text-light fs-5 fw-bold mb-1'>بورتريه</span>
                            <span className='text-secondary fs-14px'>3 مقالة</span>

                            <span className='discover-left-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                        </div>
                    </div>

                    <div className='col'>
                        <div className='d-flex flex-column discover-box align-items-start text-center w-100 p-4 rounded-4 border border-1 border-dark position-relative'>
                            <span className='semi-trans-icon mb-3'><i className="fa-solid fa-mountain-sun"></i></span>
                            <span className='text-light fs-5 fw-bold mb-1'>مناظر طبيعية</span>
                            <span className='text-secondary fs-14px'>2 مقالة</span>

                            <span className='discover-left-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                        </div>
                    </div>

                    <div className='col'>
                        <div className='d-flex flex-column discover-box align-items-start text-center w-100 p-4 rounded-4 border border-1 border-dark position-relative'>
                            <span className='semi-trans-icon mb-3'><i className="fa-solid fa-sliders"></i></span>
                            <span className='text-light fs-5 fw-bold mb-1'>تقنيات</span>
                            <span className='text-secondary fs-14px'>5 مقالة</span>

                            <span className='discover-left-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                        </div>
                    </div>

                    <div className='col'>
                        <div className='d-flex flex-column discover-box align-items-start text-center w-100 p-4 rounded-4 border border-1 border-dark position-relative'>
                            <span className='semi-trans-icon mb-3'><i className="fa-solid fa-sun"></i></span>
                            <span className='text-light fs-5 fw-bold mb-1'>معدات</span>
                            <span className='text-secondary fs-14px'>3 مقالة</span>

                            <span className='discover-left-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                        </div>
                    </div>

                </div>

            </div>

        </div>

    </div>
  )
}
