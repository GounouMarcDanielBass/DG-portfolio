import React from 'react'
import Portfolio1 from '@/assets/img/all-images/portfolio/portfolio-img1.png'
import Portfolio2 from '@/assets/img/all-images/portfolio/portfolio-img2.png'
import Portfolio3 from '@/assets/img/all-images/portfolio/portfolio-img3.png'
import Portfolio4 from '@/assets/img/all-images/portfolio/portfolio-img4.png'
import Sublogo1 from '@/assets/img/icons/sublogo1.svg'
import { Col, Container, Row } from 'react-bootstrap'
import {Link} from "gatsby"
import { useState, useEffect } from 'react'
import { API_URL } from '../lib/supabase'


const Portfolio = () => {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then(res => res.json())
      .then(data => {
        if (data.projects) setProjects(data.projects)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching projects:', err)
        setLoading(false)
      })
  }, [])


  return (
    <>
      <div id="list-item-5">
        <div className="portfolio-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="portfolio-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={800}>
                    <img src={Sublogo1} alt="" />
                    My Portfolio
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    Innovation Designs
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    Featured <span>Projects</span>
                  </h2>
                </div>
              </Col>
              <div className="space50" />
              
              {loading ? (
                <Col lg={12} className="text-center">
                  <div style={{ color: 'rgba(255,255,255,0.5)', padding: '40px' }}>Loading projects...</div>
                </Col>
              ) : projects.length === 0 ? (
                <Col lg={12} className="text-center">
                  <div style={{ color: 'rgba(255,255,255,0.5)', padding: '40px' }}>No projects found. Add them in the Admin Panel!</div>
                </Col>
              ) : (
                projects.map((project, index) => (
                  <Col 
                    key={project.id} 
                    lg={index % 3 === 0 ? 12 : 6} 
                    md={index % 3 === 0 ? 12 : 6} 
                    data-aos="fade-left" 
                    data-aos-duration={1000 + (index * 100)}
                    className={index > 0 && index % 3 === 0 ? "mt-4" : ""}
                  >
                    <div className={index % 3 === 0 ? "portfolio-boxarea click-here" : "portfolio-boxarea2 click-here"}>
                      <div className="img1">
                        <Link to="">
                          <img src={project.cover_image || Portfolio1} alt={project.title} style={{ width: '100%', height: index % 3 === 0 ? '450px' : '300px', objectFit: 'cover' }} />
                        </Link>
                      </div>
                      <div className="space24" />
                      <div className="d-flex justify-content-between align-items-center">
                        <Link to="">{project.title}</Link>
                        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
                          {project.tech_stack?.join(' · ')}
                        </span>
                      </div>
                    </div>
                  </Col>
                ))
              )}

            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Portfolio
