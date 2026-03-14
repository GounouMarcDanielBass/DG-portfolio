import React from 'react'
import Sublog1 from '@/assets/img/icons/sublogo1.svg'
import { Col, Container, Row } from 'react-bootstrap'

const Service = () => {

  return (
    <>
      <div id="list-item-3">
        <div className="service-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="service-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={800}>
                    <img src={Sublog1} alt="" />
                    My Services
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    Innovative Solutions
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    Modern <span>Tech Stack</span>
                  </h2>
                  <div className="space50" />
                  <div className="div" data-aos="fade-left" data-aos-duration={900}>
                    <div className="service-main-boxes">
                      <h4>Web Development</h4>
                      <div className="space24" />
                      <p>Building high-performance, responsive web applications using React, Next.js, and TypeScript.</p>
                    </div>
                  </div>
                  <div className="space30" />
                  <div className="div" data-aos="fade-left" data-aos-duration={1000}>
                    <div className="service-main-boxes">
                      <h4>Mobile Apps (Flutter)</h4>
                      <div className="space24" />
                      <p>Crafting beautiful cross-platform mobile applications for iOS and Android with a single codebase.</p>
                    </div>
                  </div>
                  <div className="space30" />
                  <div className="div" data-aos="fade-left" data-aos-duration={1100}>
                    <div className="service-main-boxes">
                      <h4>Backend & APIs</h4>
                      <div className="space24" />
                      <p>Developing scalable server-side architectures, RESTful APIs, and database management systems.</p>
                    </div>
                  </div>
                  <div className="space30" />
                  <div className="div" data-aos="fade-left" data-aos-duration={1200}>
                    <div className="service-main-boxes">
                      <h4>DevOps & Cloud</h4>
                      <div className="space24" />
                      <p>Implementing CI/CD pipelines and cloud infrastructure on AWS, Firebase, and Google Cloud.</p>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Service
