import React from 'react'
import { useNavigate } from 'react-router';


export default function ArticlesCard({post}) {

    const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/article/${post.id}`);
  };

  return (
   <div className="col">

     <div className="article-card rounded-24px overflow-hidden row row-cols-1 g-0 border border-1 border-dark h-100" onClick={handleClick}>

                    <div className="card-img-part overflow-hidden position-relative">

                        <img className='card-img-inner' src={post?.image} alt="" />
                        
                        <div className="card-category-tag rounded-pill fs-12px d-flex align-items-center text-light gap-2 fw-bold">{post?.category}</div>

                    </div>

                    <div className='card-content-part d-flex flex-column justify-content-between'>
                        
                        <div>
                            <div className='d-flex align-items-center mb-3 text-secondary fs-14px gap-2'>
                                <span className='text-secondary fs-14px me-2 d-flex align-items-center'><span className='ms-1'><i className="fa-regular fa-clock"></i></span>{post?.readTime}</span>
                                <span className='fs-4px'><i className="fa-solid fa-circle"></i></span>
                                <span className='text-secondary'>{post?.date}</span>
                            </div>

                        <h3 className='fw-bold fs-20px text-white mb-3 transition-2'>{post?.title}</h3>

                        <p className='text-secondary fs-14px pb-4 border-bottom border-1 border-dark'>{post?.excerpt}</p>
                        </div>

                        <div className='d-flex justify-content-between align-items-center'>
                            <div className='d-flex gap-2 align-items-center'>
                            <div>
                                <span className='card-author-img'><img src={post?.author?.avatar} alt="" /></span>
                            </div>

                            <div className='d-flex flex-column justify-content-end'>
                                <span className='text-light fs-14px'>{post?.author?.name}</span>
                                <span className='text-secondary fs-12px'>{post?.author?.role}</span>
                            </div>
                            </div>
                            <div className='dark-orange-text d-flex align-items-center fs-14px fw-semibold'>
                                <span className='card-chevron-icon fs-12px'><i className="fa-solid fa-chevron-left"></i></span>
                            </div>
                        
                        </div>

                    </div>

                </div>

   </div>
  )
}
