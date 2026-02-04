import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import MainPageLatestArticles from './pages components/Main Page/MainPageLatestArticles';
import Footer from './../components/Footer';
import axios from 'axios';

export default function ArticlePage() {

    const [slides, setSlides] = useState([]);

    useEffect(() => {
    async function getData() {
        const { data } = await axios('/data.json');
        setSlides(data.posts);
    }
    getData();
}, []);
  return (
        <>
        <div className="article-page-container">
            <div className="background-img-container position-relative">
            <img src="https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&h=400&fit=crop" alt="" />
            <div className="inner-img-container d-flex flex-column gap-5 justify-content-between">

                <div className="navigation-crumbs-btn d-flex gap-1 align-items-center rounded-pill fs-14px">
                    <Link to="/" className='text-decoration-none crumb-link'><i class="fa-solid fa-house"></i></Link>
                    <span className='text-secondary'><i class="fa-solid fa-chevron-left"></i></span>
                    <Link to="/BlogPage" className='text-decoration-none crumb-link'>المدونة</Link>
                    <span className='text-secondary'><i class="fa-solid fa-chevron-left"></i></span>
                    <span className='light-orange-text'>إضاءة</span>
                </div>

                <div className="d-flex flex-column">
                    <div className='article-header'>
                        <div className='d-flex align-items-center gap-3 mb-4'>
                            <span className='orange-btn text-light fw-bold fs-14px rounded-pill px-16px py-2'>إضاءة</span>
                            <span className='fs-14px'><span className='ms-2'><i class="fa-regular fa-calendar"></i></span>١٥ يناير ٢٠٢٦</span>
                            <span className='fs-14px'><span className='ms-2'><i class="fa-regular fa-clock"></i></span>8 دقائق للقراءة</span>
                        </div>
                        <h2 className='text-light display-3 fw-bold mb-4'>إتقان تصوير الساعة الذهبية: دليل شامل</h2>

                        <div className="author-profile d-flex align-items-center gap-2">

                            <span className='author-img'><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="" /></span>
                            <div className='d-flex flex-column'>
                                <span className='text-light fw-semibold'>سالم أحمد</span>
                                <span className='fs-14px light-text'>مصور محترف</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <div className="d-flex">
            <div className="article-text-container flexed-container row gx-5 position-relative">

                <div className='col-9'>
                    <div className="big-quote text-light p-4 rounded-4 mb-2rem fs-18px">
                    "تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين."
                    </div>

                    <p className='light-text fs-18px mb-4'>الساعة الذهبية هي أكثر الأوقات سحراً للتصوير الفوتوغرافي. ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعماً ودافئاً وساحراً.</p>

                    <div className='mb-5'>
                        <div className='d-flex gap-3 mb-4'>
                            <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
                            <span className='fs-2 fw-bolder text-light'>لماذا الساعة الذهبية؟</span>
                        </div>
                        <p className='light-text fs-18px mb-4'>الضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجاً طبيعياً والمناظر الطبيعية تتحول إلى لوحات فنية.</p>
                    </div>

                    <div className='mb-5'>
                        <div className='d-flex gap-3 mb-4'>
                            <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
                            <span className='fs-2 fw-bolder text-light'>التحضير المسبق</span>
                        </div>
                        <p className='light-text fs-18px mb-4'>خطط لجلسة التصوير مسبقاً. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك. وصل قبل 30 دقيقة لاختيار أفضل زاوية.</p>
                    </div>

                    <div className='mb-5'>
                        <div className='d-flex gap-3 mb-4'>
                            <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
                            <span className='fs-2 fw-bolder text-light'>إعدادات الكاميرا</span>
                        </div>
                        <p className='light-text fs-18px mb-4'>استخدم ISO منخفض للحصول على أقل ضوضاء. فتحة العدسة تعتمد على ما تريد: f/1.8-f/2.8 للبورتريهات مع خلفية ضبابية، أو f/8-f/11 للمناظر الطبيعية الحادة.</p>
                    </div>
                    

                    <div className='mb-5'>
                        <div className='d-flex gap-3 mb-4'>
                            <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
                            <span className='fs-2 fw-bolder text-light'>التكوين الفني</span>
                        </div>
                        <p className='light-text fs-18px mb-4'>ضع الشمس خلف موضوعك للحصول على تأثير الإضاءة الخلفية الساحر. أو استخدمها كمصدر جانبي لإبراز الملمس والعمق.</p>
                    </div>


                    <div className='mb-5'>
                        <div className='d-flex gap-3 mb-4'>
                            <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
                            <span className='fs-2 fw-bolder text-light'>الخلاصة</span>
                        </div>
                        <p className='light-text fs-18px mb-4' >الساعة الذهبية هي هدية للمصورين. استغلها جيداً وستحصل على صور لا تُنسى تتميز بجمالها الطبيعي.</p>
                    </div>

                    <div className="articles-big-tag mb-4">
                        <div>
                            <div className='d-flex gap-2 text-light fw-bold align-items-center mb-3'><span className='semi-trans-icon-2'><i className="fa-solid fa-tags"></i></span>الوسوم</div>
                            <div className='d-flex gap-2'>
                                <span className='hash-tag rounded-pill'>#إضاءة</span>
                                <span className='hash-tag rounded-pill'>#الساعة الذهبية</span>
                                <span className='hash-tag rounded-pill'>#تصوير خارجي</span>
                            </div>
                        </div>
                    </div>

                    <div className="articles-big-tag mb-4">
                        <div className='d-flex justify-content-between'>
                            <div className='d-flex gap-2 text-light fw-bold align-items-center mb-0'><span className='semi-trans-icon-2'><i className="fa-solid fa-share-nodes"></i></span>شارك المقال</div>
                            <div className='d-flex gap-2'>
                                <span className='social-icon-2'><i class="fa-brands fa-x-twitter"></i></span>
                                <span className='social-icon-2'><i class="fa-brands fa-linkedin-in"></i></span>
                                <span className='social-icon-2'><i class="fa-brands fa-whatsapp"></i></span>
                                <span className='social-icon-2'><i class="fa-solid fa-link"></i></span>

                            </div>
                        </div>
                    </div>

                    <div className="articles-big-tag mb-4">

                        <div className='d-flex gap-4'>

                            <span className='tag-img'><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="" /></span>

                            <div className='d-flex flex-column'>
                                <span className='dark-orange-text fs-12px fw-bold'>كاتب المقال</span>
                                <span className='text-light fs-5 fw-semibold'>سالم أحمد</span>
                                <span className='text-secondary fs-14px mb-2'>مصور محترف</span>
                                <p className='light-text fs-14px mb-0'>مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
                            </div>
                            
                        </div>

                    </div>
                </div>

                

                <div className="col-3 position-sticky h-100 top-100px">

                    <div className="article-sticky-part">
                        <div className='article-components p-4 rounded-4 mb-4'>
                            <div className='d-flex gap-2 text-light fw-bold align-items-center mb-4'><span className='semi-trans-icon-2'><i className="fa-solid fa-list"></i></span>محتويات المقال</div>

                            <div className='d-flex article-point'>
                                <span className='point-number-icon'>1</span><span>لماذا الساعة الذهبية؟</span>
                            </div>

                            <div className='d-flex article-point'>
                                <span className='point-number-icon'>2</span><span>التحضير المسبق</span>
                            </div>

                            <div className='d-flex article-point'>
                                <span className='point-number-icon'>3</span><span>إعدادات الكاميرا</span>
                            </div>

                            <div className='d-flex article-point'>
                                <span className='point-number-icon'>4</span><span>التكوين الفني</span>
                            </div>

                            <div className='d-flex article-point'>
                                <span className='point-number-icon'>5</span><span>الخلاصة</span>
                            </div>

                        </div>

                        <div className="articles-big-tag mb-4 d-flex gap-3 mb-4">
                        
                            <div className='bg-black p-3 d-flex flex-column align-items-center rounded-4 gap-1 text-center w-50'>
                                <span className='dark-orange-text fs-5'><i class="fa-regular fa-clock"></i></span>
                                <span className='text-light fs-6 fw-bold'>8 دقائق للقراءة</span>
                                <span className='text-secondary fs-12px'>وقت القراءة</span>
                            </div>

                            <div className='bg-black p-3 d-flex flex-column align-items-center rounded-4 gap-1 text-center w-50'>
                                <span className='dark-orange-text fs-5'><i class="fa-regular fa-calendar"></i></span>
                                <span className='text-light fs-6 fw-bold'>١٥ يناير</span>
                                <span className='text-secondary fs-12px'>تاريخ النشر</span>
                            </div>

                        </div>

                        <div className="article-orange-tag d-flex flex-column align-items-center">
                            <span className='envelope-icon-disc mb-3'><i class="fa-solid fa-envelope"></i></span>
                            <span className='text-light mb-2 fs-6 fw-bold'>لا تفوّت جديدنا</span>
                            <span className='text-secondary mb-3 fs-14px'>اشترك للحصول على أحدث المقالات</span>
                            <Link to="/BlogPage" className='look-more-btn fw-semibold'>تصفح المزيد</Link>
                        </div>
                    </div>

                </div>
            </div>

        </div>
        </div>

        <MainPageLatestArticles />
        <Footer />
        </>

  )
}















// import React, { useEffect, useState } from 'react'
// import { Link } from 'react-router'
// import MainPageLatestArticles from './pages components/Main Page/MainPageLatestArticles';
// import Footer from './../components/Footer';
// import axios from 'axios';

// export default function ArticlePage() {

//     const [slides, setSlides] = useState([]);

//     useEffect(() => {
//     async function getData() {
//         const { data } = await axios('/data.json');
//         setSlides(data.posts);
//     }
//     getData();
// }, []);
//   return (
//         <>
//         <div className="article-page-container">
//             <div className="background-img-container position-relative">
//             <img src="https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&h=400&fit=crop" alt="" />
//             <div className="inner-img-container d-flex flex-column gap-5 justify-content-between">

//                 <div className="navigation-crumbs-btn d-flex gap-1 align-items-center rounded-pill fs-14px">
//                     <Link to="/" className='text-decoration-none crumb-link'><i class="fa-solid fa-house"></i></Link>
//                     <span className='text-secondary'><i class="fa-solid fa-chevron-left"></i></span>
//                     <Link to="/BlogPage" className='text-decoration-none crumb-link'>المدونة</Link>
//                     <span className='text-secondary'><i class="fa-solid fa-chevron-left"></i></span>
//                     <span className='light-orange-text'>إضاءة</span>
//                 </div>

//                 <div className="d-flex flex-column">
//                     <div className='article-header'>
//                         <div className='d-flex align-items-center gap-3 mb-4'>
//                             <span className='orange-btn text-light fw-bold fs-14px rounded-pill px-16px py-2'>إضاءة</span>
//                             <span className='fs-14px'><span className='ms-2'><i class="fa-regular fa-calendar"></i></span>١٥ يناير ٢٠٢٦</span>
//                             <span className='fs-14px'><span className='ms-2'><i class="fa-regular fa-clock"></i></span>8 دقائق للقراءة</span>
//                         </div>
//                         <h2 className='text-light display-3 fw-bold mb-4'>إتقان تصوير الساعة الذهبية: دليل شامل</h2>

//                         <div className="author-profile d-flex align-items-center gap-2">

//                             <span className='author-img'><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="" /></span>
//                             <div className='d-flex flex-column'>
//                                 <span className='text-light fw-semibold'>سالم أحمد</span>
//                                 <span className='fs-14px light-text'>مصور محترف</span>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//             </div>
//         </div>

//         <div className="d-flex">
//             <div className="article-text-container flexed-container row gx-5 position-relative">

//                 <div className='col-9'>
//                     <div className="big-quote text-light p-4 rounded-4 mb-2rem fs-18px">
//                     "تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين."
//                     </div>

//                     <p className='light-text fs-18px mb-4'>الساعة الذهبية هي أكثر الأوقات سحراً للتصوير الفوتوغرافي. ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعماً ودافئاً وساحراً.</p>

//                     <div className='mb-5'>
//                         <div className='d-flex gap-3 mb-4'>
//                             <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
//                             <span className='fs-2 fw-bolder text-light'>لماذا الساعة الذهبية؟</span>
//                         </div>
//                         <p className='light-text fs-18px mb-4'>الضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجاً طبيعياً والمناظر الطبيعية تتحول إلى لوحات فنية.</p>
//                     </div>

//                     <div className='mb-5'>
//                         <div className='d-flex gap-3 mb-4'>
//                             <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
//                             <span className='fs-2 fw-bolder text-light'>التحضير المسبق</span>
//                         </div>
//                         <p className='light-text fs-18px mb-4'>خطط لجلسة التصوير مسبقاً. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك. وصل قبل 30 دقيقة لاختيار أفضل زاوية.</p>
//                     </div>

//                     <div className='mb-5'>
//                         <div className='d-flex gap-3 mb-4'>
//                             <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
//                             <span className='fs-2 fw-bolder text-light'>إعدادات الكاميرا</span>
//                         </div>
//                         <p className='light-text fs-18px mb-4'>استخدم ISO منخفض للحصول على أقل ضوضاء. فتحة العدسة تعتمد على ما تريد: f/1.8-f/2.8 للبورتريهات مع خلفية ضبابية، أو f/8-f/11 للمناظر الطبيعية الحادة.</p>
//                     </div>
                    

//                     <div className='mb-5'>
//                         <div className='d-flex gap-3 mb-4'>
//                             <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
//                             <span className='fs-2 fw-bolder text-light'>التكوين الفني</span>
//                         </div>
//                         <p className='light-text fs-18px mb-4'>ضع الشمس خلف موضوعك للحصول على تأثير الإضاءة الخلفية الساحر. أو استخدمها كمصدر جانبي لإبراز الملمس والعمق.</p>
//                     </div>


//                     <div className='mb-5'>
//                         <div className='d-flex gap-3 mb-4'>
//                             <span className='camera-icon'><i class="fa-solid fa-camera"></i></span>
//                             <span className='fs-2 fw-bolder text-light'>الخلاصة</span>
//                         </div>
//                         <p className='light-text fs-18px mb-4' >الساعة الذهبية هي هدية للمصورين. استغلها جيداً وستحصل على صور لا تُنسى تتميز بجمالها الطبيعي.</p>
//                     </div>

//                     <div className="articles-big-tag mb-4">
//                         <div>
//                             <div className='d-flex gap-2 text-light fw-bold align-items-center mb-3'><span className='semi-trans-icon-2'><i className="fa-solid fa-tags"></i></span>الوسوم</div>
//                             <div className='d-flex gap-2'>
//                                 <span className='hash-tag rounded-pill'>#إضاءة</span>
//                                 <span className='hash-tag rounded-pill'>#الساعة الذهبية</span>
//                                 <span className='hash-tag rounded-pill'>#تصوير خارجي</span>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="articles-big-tag mb-4">
//                         <div className='d-flex justify-content-between'>
//                             <div className='d-flex gap-2 text-light fw-bold align-items-center mb-0'><span className='semi-trans-icon-2'><i className="fa-solid fa-share-nodes"></i></span>شارك المقال</div>
//                             <div className='d-flex gap-2'>
//                                 <span className='social-icon-2'><i class="fa-brands fa-x-twitter"></i></span>
//                                 <span className='social-icon-2'><i class="fa-brands fa-linkedin-in"></i></span>
//                                 <span className='social-icon-2'><i class="fa-brands fa-whatsapp"></i></span>
//                                 <span className='social-icon-2'><i class="fa-solid fa-link"></i></span>

//                             </div>
//                         </div>
//                     </div>

//                     <div className="articles-big-tag mb-4">

//                         <div className='d-flex gap-4'>

//                             <span className='tag-img'><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="" /></span>

//                             <div className='d-flex flex-column'>
//                                 <span className='dark-orange-text fs-12px fw-bold'>كاتب المقال</span>
//                                 <span className='text-light fs-5 fw-semibold'>سالم أحمد</span>
//                                 <span className='text-secondary fs-14px mb-2'>مصور محترف</span>
//                                 <p className='light-text fs-14px mb-0'>مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
//                             </div>
                            
//                         </div>

//                     </div>
//                 </div>

                

//                 <div className="col-3 position-sticky h-100 top-100px">

//                     <div className="article-sticky-part">
//                         <div className='article-components p-4 rounded-4 mb-4'>
//                             <div className='d-flex gap-2 text-light fw-bold align-items-center mb-4'><span className='semi-trans-icon-2'><i className="fa-solid fa-list"></i></span>محتويات المقال</div>

//                             <div className='d-flex article-point'>
//                                 <span className='point-number-icon'>1</span><span>لماذا الساعة الذهبية؟</span>
//                             </div>

//                             <div className='d-flex article-point'>
//                                 <span className='point-number-icon'>2</span><span>التحضير المسبق</span>
//                             </div>

//                             <div className='d-flex article-point'>
//                                 <span className='point-number-icon'>3</span><span>إعدادات الكاميرا</span>
//                             </div>

//                             <div className='d-flex article-point'>
//                                 <span className='point-number-icon'>4</span><span>التكوين الفني</span>
//                             </div>

//                             <div className='d-flex article-point'>
//                                 <span className='point-number-icon'>5</span><span>الخلاصة</span>
//                             </div>

//                         </div>

//                         <div className="articles-big-tag mb-4 d-flex gap-3 mb-4">
                        
//                             <div className='bg-black p-3 d-flex flex-column align-items-center rounded-4 gap-1 text-center w-50'>
//                                 <span className='dark-orange-text fs-5'><i class="fa-regular fa-clock"></i></span>
//                                 <span className='text-light fs-6 fw-bold'>8 دقائق للقراءة</span>
//                                 <span className='text-secondary fs-12px'>وقت القراءة</span>
//                             </div>

//                             <div className='bg-black p-3 d-flex flex-column align-items-center rounded-4 gap-1 text-center w-50'>
//                                 <span className='dark-orange-text fs-5'><i class="fa-regular fa-calendar"></i></span>
//                                 <span className='text-light fs-6 fw-bold'>١٥ يناير</span>
//                                 <span className='text-secondary fs-12px'>تاريخ النشر</span>
//                             </div>

//                         </div>

//                         <div className="article-orange-tag d-flex flex-column align-items-center">
//                             <span className='envelope-icon-disc mb-3'><i class="fa-solid fa-envelope"></i></span>
//                             <span className='text-light mb-2 fs-6 fw-bold'>لا تفوّت جديدنا</span>
//                             <span className='text-secondary mb-3 fs-14px'>اشترك للحصول على أحدث المقالات</span>
//                             <Link to="/BlogPage" className='look-more-btn fw-semibold'>تصفح المزيد</Link>
//                         </div>
//                     </div>

//                 </div>
//             </div>

//         </div>
//         </div>

//         <MainPageLatestArticles />
//         <Footer />
//         </>

//   )
// }