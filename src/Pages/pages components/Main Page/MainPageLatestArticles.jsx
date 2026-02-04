import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import ArticlesCard from './../../../components/ArticlesCard';

export default function MainPageLatestArticles() {

    const [slides, setSlides] = useState([]);

    useEffect(() => {
    async function getData() {
        const { data } = await axios('/data.json');
        setSlides(data.posts);
    }
    getData();
}, []);
    return (

        <div className="d-flex home-latest-articles-section border-bottom border-1 border-dark">

            <div className="flexed-container home-articles-container">
                <div className="latest-articles-header mb-3rem">

                    <div className='fs-14px rounded-pill semi-trans-btn mb-3'>
                        <div className='d-flex align-items-center gap-1'>
                            <span className='small-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                            <span className='big-glowing-circle d-flex align-items-center'><i className="fa-solid fa-circle"></i></span>
                            <span className='dark-orange-text'>الأحدث</span>
                        </div>
                    </div>

                    <h2 className='display-3 text-light fw-bold'>أحدث المقالات</h2>

                    <div className='d-flex justify-content-between w-100 align-items-end'>

                        <p className='text-secondary fs-18px mb-0'>محتوى جديد طازج من المطبعة</p>

                        <Link to="/BlogPage" className='transition show-all-artis-btn dark-orange-text fw-semibold text-white text-decoration-none d-flex justify-content-center align-items-center' ><span className='dark-orange-text'>عرض جميع المقالات</span><span className='show-all-arts-arrow transition me-2 dark-orange-text d-flex justify-content-center align-items-center'><i className="fa-solid fa-arrow-left"></i></span></Link>

                    </div>
                    </div>

                        <div className="all-articles-container container-fluid row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">

                            {slides.slice(3, 6).map(post => (
                                                    <ArticlesCard key={post.id} post={post} />
                                                ))}
                        </div>


                </div>
            </div>
    )
}
