import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import MainPageLatestArticles from './pages components/Main Page/MainPageLatestArticles';
import Footer from './../components/Footer';
import axios from 'axios';

export default function ArticlePage() {

    const { id } = useParams();
    const [article, setArticle] = useState(null);

    useEffect(() => {
        async function getData() {
            const { data } = await axios('/data.json');

            const found = data.posts.find(post => String(post.id) === id);
            setArticle(found);
        }
        getData();
    }, [id]);

    if (!article) return null;

  return (
    <>
      <div className="article-page-container">
        <div className="background-img-container position-relative">
          <img src={article.image} alt="" />

          <div className="inner-img-container d-flex flex-column gap-5 justify-content-between">

            <div className="navigation-crumbs-btn d-flex gap-1 align-items-center rounded-pill fs-14px">
              <Link to="/" className='text-decoration-none crumb-link'>
                <i className="fa-solid fa-house"></i>
              </Link>
              <span className='text-secondary'><i className="fa-solid fa-chevron-left"></i></span>
              <Link to="/BlogPage" className='text-decoration-none crumb-link'>المدونة</Link>
              <span className='text-secondary'><i className="fa-solid fa-chevron-left"></i></span>
              <span className='light-orange-text'>{article.category}</span>
            </div>

            <div className="d-flex flex-column">
              <div className='article-header'>
                <div className='d-flex align-items-center gap-3 mb-4'>
                  <span className='orange-btn text-light fw-bold fs-14px rounded-pill px-16px py-2'>
                    {article.category}
                  </span>
                  <span className='fs-14px'>
                    <span className='ms-2'><i className="fa-regular fa-calendar"></i></span>
                    {article.date}
                  </span>
                  <span className='fs-14px'>
                    <span className='ms-2'><i className="fa-regular fa-clock"></i></span>
                    {article.readTime}
                  </span>
                </div>

                <h2 className='text-light fs-3_75rem fw-bold mb-4'>
                  {article.title}
                </h2>

                <div className="author-profile d-flex align-items-center gap-2">
                  <span className='author-img'>
                    <img src={article.author.avatar} alt="" />
                  </span>
                  <div className='d-flex flex-column'>
                    <span className='text-light fw-semibold'>{article.author.name}</span>
                    <span className='fs-14px light-text'>{article.author.role}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="d-flex">
          <div className="article-text-container flexed-container row gx-3 position-relative">

            <div className='col-12 col-lg-9'>

              <div className="big-quote text-light p-4 rounded-4 mb-2rem fs-18px">
                "{article.excerpt}"
              </div>

              <p className='light-text fs-18px mb-4'>
                {article.content.split('\n')[0]}
              </p>

              {article.content
                .split('\n## ')
                .slice(1)
                .map((section, index) => {
                  const [title, ...body] = section.split('\n\n');
                  return (
                    <div className='mb-5' key={index}>
                      <div className='d-flex gap-3 mb-4'>
                        <span className='camera-icon'>
                          <i className="fa-solid fa-camera"></i>
                        </span>
                        <span className='fs-2 fw-bolder text-light'>{title}</span>
                      </div>
                      <p className='light-text fs-18px mb-4'>
                        {body.join('\n\n')}
                      </p>
                    </div>
                  );
                })}

              <div className="articles-big-tag mb-4">
                <div>
                  <div className='d-flex gap-2 text-light fw-bold align-items-center mb-3'>
                    <span className='semi-trans-icon-2'>
                      <i className="fa-solid fa-tags"></i>
                    </span>
                    الوسوم
                  </div>
                  <div className='d-flex gap-2'>
                    {article.tags.map((tag, i) => (
                      <span key={i} className='hash-tag rounded-pill'>#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="articles-big-tag mb-4">
                        <div className='d-flex justify-content-between'>
                            <div className='d-flex gap-2 text-light fw-bold align-items-center mb-0'><span className='semi-trans-icon-2'><i className="fa-solid fa-share-nodes"></i></span>شارك المقال</div>
                            <div className='d-flex gap-2'>
                                <span className='social-icon-2'><i className="fa-brands fa-x-twitter"></i></span>
                                <span className='social-icon-2'><i className="fa-brands fa-linkedin-in"></i></span>
                                <span className='social-icon-2'><i className="fa-brands fa-whatsapp"></i></span>
                                <span className='social-icon-2'><i className="fa-solid fa-link"></i></span>

                            </div>
                        </div>
                    </div>

              <div className="articles-big-tag mb-4">
                <div className='d-flex gap-4'>
                  <span className='tag-img'>
                    <img src={article.author.avatar} alt="" />
                  </span>
                  <div className='d-flex flex-column'>
                    <span className='dark-orange-text fs-12px fw-bold'>كاتب المقال</span>
                    <span className='text-light fs-5 fw-semibold'>{article.author.name}</span>
                    <span className='text-secondary fs-14px mb-2'>{article.author.role}</span>
                    <p className='light-text fs-14px mb-0'>
                      {article.author.role}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div className="sticky-components col-12 col-lg-3 h-100">
            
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
                                            <span className='dark-orange-text fs-5'><i className="fa-regular fa-clock"></i></span>
                                            <span className='text-light fs-6 fw-bold'>{article.readTime}</span>
                                            <span className='text-secondary fs-12px'>وقت القراءة</span>
                                        </div>
            
                                        <div className='bg-black p-3 d-flex flex-column align-items-center rounded-4 gap-1 text-center w-50'>
                                            <span className='dark-orange-text fs-5'><i className="fa-regular fa-calendar"></i></span>
                                            <span className='text-light fs-6 fw-bold'>{article.date}</span>
                                            <span className='text-secondary fs-12px'>تاريخ النشر</span>
                                        </div>
            
                                    </div>
            
                                    <div className="article-orange-tag d-flex flex-column align-items-center mb-4">
                                        <span className='envelope-icon-disc mb-3'><i className="fa-solid fa-envelope"></i></span>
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
