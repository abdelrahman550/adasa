import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import MainPageArticleSlide from './MainPageArticleSlide';

export default function MainPageArticles() {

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
    
        <div className="d-flex home-articles-section border-bottom border-1 border-dark">

            <div className="flexed-container home-articles-container">

            <div className="articles-container-header mb-3rem">

                <div className='fs-14px rounded-pill semi-trans-btn mb-2rem'>
                    <div className='d-flex align-items-center gap-1'>
                        <span className='small-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                        <span className='big-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                        <span className='dark-orange-text'>مميز</span>
                    </div>
                </div>

                <h2 className='display-3 text-light fw-bold'>مقالات مختارة</h2>

                <div className='d-flex justify-content-between w-100 align-items-end'>

                    <p className='text-secondary fs-18px mb-0'>محتوى منتقى لبدء رحلة تعلمك</p>

                    <Link to="/BlogPage" className='display-all-btn bg-orange rounded-12px text-white text-decoration-none d-flex justify-content-center align-items-center' ><span>عرض الكل</span><span className='display-all-arrow fs-12px d-flex justify-content-center align-items-center'><i className="fa-solid fa-chevron-left"></i></span></Link>

                </div>

            </div>

                <div className="all-articles-container d-flex flex-column gap-5">
                    {slides.slice(0, 3).map(post => (
                        <MainPageArticleSlide key={post.id} post={post} />
                    ))}
                </div>

            </div>

        </div>

    </>
  )
}
