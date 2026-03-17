import React, { useState, useEffect } from 'react'
import BlogImg05 from '@/assets/img/all-images/blog/blog-img5.png'
import SubLogo1 from '@/assets/img/icons/sublogo1.svg'
import { Col, Container, Row } from 'react-bootstrap'
import { FaCalendarDays, FaClock, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa6'
import {Link} from "gatsby"
import { API_URL } from '@/lib/supabase'
import LikeButton from '@/components/LikeButton'
import CommentSection from '@/components/CommentSection'

const BlogDetails = ({ pageContext, location }: any) => {
  // Use slug from pageContext (static) or extract from URL (client-side route)
  let { slug } = pageContext || {};
  if (!slug && location) {
    const pathParts = location.pathname.split('/');
    slug = pathParts[pathParts.length - 1] || pathParts[pathParts.length - 2];
  }

  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetch(`${API_URL}/api/posts/${slug}`)
        .then(res => res.json())
        .then(data => {
          if (data.post) setPost(data.post);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching post:', err);
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) return <div className="text-center p-5">Loading article details...</div>;
  if (!post) return <div className="text-center p-5">Article not found.</div>;

  return (
    <>
      <div id="list-item-1">
        <div className="blog-single-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="heading1">
                  <h5>
                    <img src={SubLogo1} alt="image" />
                    {post.tags?.[0] || 'Blog details'}
                  </h5>
                  <div className="space24" />
                  <h2>{post.title}</h2>
                </div>
                <div className="space48" />
                <div className="blog-details-content">
                  <div className="list d-flex justify-content-between align-items-center flex-wrap">
                    <ul className="mb-0">
                      <li>
                        <Link to="">
                          <img src={BlogImg05} alt="image" /> Marc Daniel
                        </Link>
                        <span> | </span>
                      </li>
                      <li>
                        <Link to="">{post.tags?.[0] || 'Fullstack'}</Link>
                      </li>
                    </ul>
                    <ul className="list1 mb-0 mt-2 mt-md-0">
                      <li>
                        <Link to="">
                          <FaCalendarDays className="fa-solid " /> {new Date(post.published_at || post.created_at).toLocaleDateString()}
                        </Link>
                        <span> | </span>
                      </li>
                      <li>
                        <Link to="">
                          <FaClock className="fa-solid" /> {Math.ceil((post.content?.length || 0) / 1000) + 1} min read
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="space24" />
                  <div className="img1">
                    <img src={post.cover_image || BlogImg05} alt={post.title} className="w-100 rounded" style={{maxHeight: '500px', objectFit: 'cover'}} />
                  </div>

                  <div className="space40" />
                  <div className="d-flex justify-content-end">
                    <LikeButton targetType="post" targetId={post.id} initialCount={post.likes_count || 0} />
                  </div>
                  
                  <div className="space24" />
                  <div className="post-body-content" dangerouslySetInnerHTML={{ __html: post.content }} />
                  
                  <div className="space48" />
                  <div className="tags-social">
                    <div className="tags">
                      <ul>
                        <li>Tags:</li>
                        {(post.tags || ['TechInsight']).map((tag: string) => (
                          <li key={tag}>
                            <Link to="">#{tag}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="social">
                      <ul>
                        <li>Social:</li>
                        <li>
                          <Link to=""><FaFacebookF className="fa-brands" /></Link>
                        </li>
                        <li>
                          <Link to=""><FaInstagram className="fa-brands" /></Link>
                        </li>
                        <li>
                          <Link to="" className="m-0"><FaYoutube className="fa-brands" /></Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="space48" />
                  <CommentSection targetType="post" targetId={post.id} />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default BlogDetails
