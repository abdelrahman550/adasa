import React from 'react'
import { Link } from 'react-router';

export default function Footer() {
  return (
      <footer className="footer-section border-top border-dark">
          <div className="container py-5">

              <div className="row gy-5 text-light">

                  <div className="col-lg-4">
                      <div className="d-flex align-items-center gap-2 mb-3">
                          <div className="brand-icon">ع</div>
                          <h5 className="mb-0 fw-bold">عدسة</h5>
                      </div>

                      <p className="footer-text">
                          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
                          ونصائح عملية لتطوير مهاراتكم.
                      </p>

                      <div className="d-flex gap-2 mt-3 footer-icons">
                          <div className="social-icon"><i className="fa-brands fa-x-twitter"></i></div>
                          <div className="social-icon"><i className="fa-brands fa-github"></i></div>
                          <div className="social-icon"><i className="fa-brands fa-linkedin"></i></div>
                          <div className="social-icon"><i className="fa-brands fa-youtube"></i></div>
                      </div>
                  </div>

                  <div className="col-lg-2">
                      <h6 className="footer-title d-flex align-items-center gap-2">
                          <span className="footer-line"></span> استكشف
                      </h6>

                      <ul className="footer-list">
                          <li className='position-relative'><Link className='text-decoration-none text-secondary' to="/">الرئيسية</Link>
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span></li>
                          <li className='position-relative'><Link className='text-decoration-none text-secondary' to="/BlogPage">المدونة</Link>
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span></li>
                          <li className='position-relative'>من نحن
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                          </li>
                      </ul>
                  </div>


                  <div className="col-lg-2">
                      <h6 className="footer-title d-flex align-items-center gap-2">
                          <span className="footer-line"></span> التصنيفات
                      </h6>

                      <ul className="footer-list">
                          <li className='position-relative'>إضاءة
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                          </li>
                          <li className='position-relative'>بورتريه
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                          </li>
                          <li className='position-relative'>مناظر طبيعية
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                          </li>
                          <li className='position-relative'>تقنيات
                              <span className='position-absolute item-arrow'><i className="fa-solid fa-chevron-left"></i></span>
                          </li>
                      </ul>
                  </div>

                  <div className="col-lg-4">
                      <h6 className="footer-title d-flex align-items-center gap-2">
                          <span className="footer-line"></span> ابقى على اطلاع
                      </h6>
                      <p className="footer-text">
                          اشترك للحصول على أحدث المقالات والتحديثات.
                      </p>

                      <input
                          type="email"
                          className="footer-input mb-3"
                          placeholder="أدخل بريدك الإلكتروني"
                      />

                      <button className="footer-btn w-100">
                          اشترك
                      </button>
                  </div>


              </div>
          </div>

          <div className="footer-bottom border-top border-dark py-3">
              <div className="container d-flex justify-content-between text-secondary small flex-column flex-md-row text-md-start text-center">

                  <div>
                      © 2026 عدسة. صُنع بكل <span className="text-orange"><i className="fa-solid fa-heart"></i></span> جميع الحقوق محفوظة.
                  </div>
                  <div>
                      سياسة الخصوصية · شروط الخدمة
                  </div>
              </div>
          </div>
      </footer>
  );
}
