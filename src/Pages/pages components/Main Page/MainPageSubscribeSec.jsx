import React from 'react'

export default function MainPageSubscribeSec() {
  return (
    <div className="d-flex home-subscribe-section border-bottom border-1 border-dark position-relative z-1 overflow-hidden">

            <div className="flexed-container home-articles-container d-flex justify-content-center">

                <div className="subscribe-block text-center z-3">

                    <div className='d-flex justify-content-center mb-4'>
                        <span className='envelope-icon fw-lighter'><i className="fa-regular fa-envelope"></i></span>
                    </div>

                    <h2 className='text-light fs-1 fw-bolder mb-3'> اشترك في<span className='gradient-text'> نشرتنا الإخبارية </span></h2>

                    <p className='fs-18px text-secondary fw-medium mb-2rem'>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

                    <form className='d-flex justify-content-center mb-4'>
                        <div className="email-input d-flex justify-content-center gap-2">
                            <input type="email" placeholder="أدخل بريدك الإلكتروني" />
                            <button className='submit-btn px-2rem py-3 text-light fw-semibold'>اشترك الآن</button>
                        </div>
                    </form>

                    <div className="subscribe-info d-flex gap-4 align-items-center justify-content-center fs-14px">
                        <div className="subsribed-users flex-shrink-0">

                            <span><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="" /></span>
                            <span><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" alt="" /></span>
                            <span><img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" alt="" /></span>

                        </div>

                        <span className='text-secondary'>انضم لـ <span className='text-light'>+10,000</span> مصور</span>

                        <span className='text-secondary fs-3px d-inline-flex align-items-center'><i className="fa-solid fa-circle"></i></span>

                        <span className='text-secondary'>بدون إزعاج</span>

                        <span className='text-secondary fs-3px d-inline-flex align-items-center'><i className="fa-solid fa-circle"></i></span>

                        <span className='text-secondary'>إلغاء الاشتراك في أي وقت</span>
                    </div>
                </div>

            </div>

            <div className='position-absolute upper-center-glow z-2'></div>

    </div>
  )
}
