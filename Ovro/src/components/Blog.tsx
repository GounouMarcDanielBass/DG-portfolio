import Blog01 from '@/assets/img/all-images/blog/blog-img1.png'
import Blog2 from '@/assets/img/all-images/blog/blog-img2.png'
import Blog3 from '@/assets/img/all-images/blog/blog-img3.png'
import Blog4 from '@/assets/img/all-images/blog/blog-img4.png'
import Blog5 from '@/assets/img/all-images/blog/blog-img5.png'
import Sublog1 from '@/assets/img/icons/sublogo1.svg'
import Aos from 'aos'
import { useEffect } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { FaAngleLeft, FaAngleRight, FaCalendar, FaClock } from 'react-icons/fa6'
import {Link} from "gatsby"
import React, { useState } from 'react'
import { API_URL } from '../lib/supabase'

const Blog = () => {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/api/posts`)
      .then(res => res.json())
      .then(data => {
        if (data.posts) setPosts(data.posts)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching posts:', err)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    })

    return () => {
      Aos.refresh()
    }
  }, [])
  return (
    <>
      <div id="list-item-7">
        <div className="blog-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="blog-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={900}>
                    <img src={Sublog1} alt="" />
                    Our Blog
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    Our Latest Blog Idea
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1200}>
                    Tech <span>Insights</span>
                  </h2>
                  <div className="space60" />
                  <Row>
                    {loading ? (
                      <Col lg={12} className="text-center">
                        <div style={{ color: 'rgba(255,255,255,0.5)', padding: '40px' }}>Loading articles...</div>
                      </Col>
                    ) : posts.length === 0 ? (
                      <Col lg={12} className="text-center">
                        <div style={{ color: 'rgba(255,255,255,0.5)', padding: '40px' }}>No articles yet. Check back soon!</div>
                      </Col>
                    ) : (
                      posts.map((post, index) => (
                        <Col key={post.id} lg={6} md={6} className="mb-4">
                          <div className="blog-boxarea">
                            <div className="reveal-item img1 rounded" data-aos="reveal-item">
                              <div className="reveal-animation reveal-end reveal-primary aos" data-aos="reveal-end" />
                              <img className="w-100" src={post.cover_image || Blog01} alt={post.title} style={{ height: '300px', objectFit: 'cover' }} />
                            </div>
                            <div className="content-area">
                              <ul>
                                <li>
                                  <Link to="">{post.tags?.[0] || 'Tech'}</Link>
                                </li>
                                <li>
                                  <Link to="">
                                    <FaClock className="fa-regular" />
                                    &nbsp; {Math.ceil((post.content?.length || 0) / 1000) + 1} min read
                                  </Link>
                                </li>
                              </ul>
                              <div className="space16" />
                              <Link to={`/blog-single/${post.slug}`}>{post.title}</Link>
                              <div className="space16" />
                              <ul className="social-counts">
                                <li>
                                  <Link to="">
                                    <img src={Blog5} alt="" />
                                    Marc Daniel
                                  </Link>
                                </li>
                                <li className="ms-auto" style={{fontSize: '14px', opacity: 0.8}}>
                                    <span>❤️ {post.likes_count || 0}</span>
                                    <span className="ms-3">💬 {post.comments_count || 0}</span>
                                </li>
                              </ul>
                              <div className="space16" />
                              <ul>
                                <li>
                                  <Link to="">
                                    <FaCalendar className="fa-regular" />
                                    &nbsp; {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </Col>
                      ))
                    )}

                    <div className="space30" />
                    <div className="pagination-area">
                      <nav aria-label="Page navigation example">
                        <ul className="pagination justify-content-center">
                          <li className="page-item">
                            <Link className="page-link" to="" aria-label="Previous">
                              <FaAngleLeft className="fa-solid" />
                            </Link>
                          </li>
                          <li className="page-item">
                            <Link className="page-link active" to="">
                              1
                            </Link>
                          </li>
                          <li className="page-item">
                            <Link className="page-link" to="">
                              2
                            </Link>
                          </li>
                          <li className="page-item">
                            <Link className="page-link" to="">
                              ...
                            </Link>
                          </li>
                          <li className="page-item">
                            <Link className="page-link" to="">
                              12
                            </Link>
                          </li>
                          <li className="page-item">
                            <Link className="page-link" to="" aria-label="Next">
                              <FaAngleRight className="fa-solid fa-angle-right" />
                            </Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </Row>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Blog
