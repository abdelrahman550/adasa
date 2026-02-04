import { useNavigate } from "react-router";

export default function MainPageArticleSlide({post}) {

    const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/article/${post.id}`);
  };

  return (
    <>
    
    <div className="article-slide rounded-24px  overflow-hidden row row-cols-1 row-cols-md-2 g-0 border border-1 border-dark" onClick={handleClick}>

                    <div className="slide-img-part overflow-hidden position-relative">

                        <img className='slide-img-inner' src={post?.image} alt="" />
                        
                        <div className="special-tag rounded-pill fs-12px d-flex align-items-center text-light gap-2 fw-bold"><span><i className="fa-solid fa-star"></i></span>مميز</div>

                    </div>

                    <div className='slide-content-part d-flex flex-column justify-content-between'>
                        
                        <div>
                            <div className='d-flex align-items-center mb-3'>
                            <span className='semi-trans-btn-2 rounded-pill dark-orange-text fs-12px'>{post?.category}</span>
                            <span className='text-secondary fs-14px me-2 d-flex align-items-center'><span className='ms-1'><i className="fa-regular fa-clock"></i></span>{post?.readTime}</span>
                        </div>

                        <h3 className='fw-bold fs-1_875rem text-white mb-3 transition-2'>{post?.title}</h3>

                        <p className='text-secondary mb-4'>{post?.excerpt}</p>
                        </div>

                        <div className='d-flex justify-content-between align-items-center'>
                            <div className='d-flex gap-2 align-items-center'>
                            <div>
                                <span className='slide-author-img'><img src={post?.author?.avatar} alt="" /></span>
                            </div>

                            <div className='d-flex flex-column '>
                                <span className='text-light fs-14px'>{post?.author?.name}</span>
                                <span className='text-secondary fs-12px'>{post?.date}</span>
                            </div>
                            </div>
                            <div className='dark-orange-text d-flex align-items-center fs-14px fw-semibold'>
                                <span><span className='sliding-text transition d-inline-block'>اقرأ المقال</span><span className='me-2'><i className="fa-solid fa-arrow-left"></i></span></span>
                            </div>
                        
                        </div>

                    </div>

                </div>

    </>
  )
}
