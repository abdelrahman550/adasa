import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ArticlesCard from '../../../components/ArticlesCard';
import BlogPageArticleSlide from './BlogPageArticleSlide';
import { useNavigate } from 'react-router';

export default function BlogPageMainContent() {

    const [slides, setSlides] = useState([]);
    const [isItGrid , setIsItGrid] = useState(true);
    const [shownCategory, setShownCategory] = useState('جميع المقالات');
    const [searchWord, setSearchWord] = useState('');

    const navigate = useNavigate();

    function displayGrid() {
        setIsItGrid(true);
    }

    function displayList() {
        setIsItGrid(false);
    }

    useEffect(() => {
        async function getData() {
            const { data } = await axios('/data.json');
            setSlides(data.posts);
        }
        getData();
    }, []);

    const handleCategoryClick = (category) => {
        setShownCategory(category);
    }

    const handleClick = (postId) => {
        navigate(`/article/${postId}`);
    }

    const renderedPosts = slides
        .slice(0, 6)
        .filter(post => {
            const matchesCategory = shownCategory === 'جميع المقالات' || post.category === shownCategory;
            const matchesSearch = post.title.toLowerCase().includes(searchWord.toLowerCase());
            return matchesCategory && matchesSearch;
        });

    // Categories
    const categories = ['جميع المقالات', 'إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات', 'معدات'];

    return (
        <div className="d-flex blog-content-section border-bottom border-1 border-dark ">
            <div className="flexed-container position-relative">

                <div className="blog-content-bar py-3 d-flex flex-column flex-md-row gap-md-0 gap-3 justify-content-between gap-2 border-bottom border-1 border-dark">
                    
                    <div className='search-input d-flex position-relative'>
                        <input 
                            type="text" 
                            placeholder='ابحث في المقالات...' 
                            value={searchWord}
                            onChange={e => setSearchWord(e.target.value)}
                        />
                        <span className='search-input-icon position-absolute'>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </span>
                    </div>

                    <div className='d-flex align-items-center gap-2 fw-medium flex-wrap justify-content-center'>
                        {categories.map((cat, i) => (
                            <span
                                key={i}
                                className={`bar-category ${shownCategory === cat ? 'active' : ''}`}
                                onClick={() => handleCategoryClick(cat)}
                                style={{ cursor: 'pointer' }}
                            >
                                {cat}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="blog-content-container">

                    <div className="blog-content-info d-flex justify-content-between mb-3">
                        <span className='text-secondary'>
                            عرض <span className='text-light'>{renderedPosts.length}</span> مقالات
                        </span>

                        <div className='grid-list-holder'>
                            <span className={`display-grid-list make-it-cards-btn ${isItGrid ? 'active' : ''}`} onClick={displayGrid} >
                                <i className="fa-solid fa-table-cells-large"></i>
                            </span>
                            <span className={`display-grid-list make-it-lists-btn ${isItGrid ? '' : 'active'}`} onClick={displayList} >
                                <i className="fa-solid fa-bars"></i>
                            </span>
                        </div>
                    </div>

                    {isItGrid ? (
                        <div className="all-articles-container container-fluid row row-cols-1 row-cols-md-2 row-cols-lg-3 gx-0 gy-3 gx-md-4 gy-md-4 mx-auto">
                            {renderedPosts.map(post => (
                                <ArticlesCard
                                    key={post.id}
                                    post={post}
                                    displayFunc={() => handleClick(post.id)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="all-articles-container d-flex flex-column gap-4">
                            {renderedPosts.map(post => (
                                <BlogPageArticleSlide
                                    key={post.id}
                                    post={post}
                                    displayFunc={() => handleClick(post.id)}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}
