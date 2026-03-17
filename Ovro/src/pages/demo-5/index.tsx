import { Col, Container, Row } from 'react-bootstrap'
import About from '../../components/About'
import Blog from '../../components/Blog'
import Contact from '../../components/Contact'
import IconVertical from '../../components/IconVertical'
import Main from '../../components/Main'
import Portfolio from '../../components/Portfolio'
import Service from '../../components/Service'
import SidebarPage from '../../components/Sidebar'
import Skills from '../../components/Skills'
import Testimonial from '../../components/Testimonials'
import TopNav from '../../components/TopNav'
import React, { useEffect } from 'react'
import BaseLayout from "@/components/BaseLayout";

const Demo5Page = () => {

  useEffect(() => {
    // Import bootstrap dynamically to ensure it runs on the client side
    if (typeof window !== 'undefined') {
        try {
            const bootstrap = require('bootstrap/dist/js/bootstrap.bundle.min.js');
            const scrollData = document.querySelector('.scrollspy-example');
            // If the whole page scrolls, body is the spy. 
            // If .scrollspy-example scrolls, it is the spy.
            // In this layout, if it doesn't have fixed height, body is usually the spy.
            const spyElement = document.body;
            
            if (bootstrap && bootstrap.ScrollSpy && spyElement) {
                // Remove existing instances if any to avoid duplication
                const existing = bootstrap.ScrollSpy.getInstance(spyElement);
                if (existing) existing.dispose();

                new bootstrap.ScrollSpy(spyElement, {
                    target: '#list-example',
                    offset: 100
                });
            }
        } catch (err) {
            console.error('ScrollSpy initialization error:', err);
        }
    }
  }, []);

  return (
    <BaseLayout>
      <div className="body1">
        <TopNav />
        <div className="main-hero-area5 parallaxie">
          <video className="body-overlay" muted autoPlay loop>
            <source src="/video4.mp4" type="video/mp4" />
          </video>
          <Container>
            <Row>
              <Col lg={4}>
                <div className="personal-contact-box" data-aos="fade-right" data-aos-duration={1000}>
                  <IconVertical />
                  <SidebarPage />
                </div>
              </Col>
              <Col lg={8}>
                <div className="scrollspy-example" tabIndex={0}>
                  <Main />
                  <div className="space50" />
                  <About />
                  <Service />
                  <div className="space50" />
                  <Skills />
                  <div className="space30" />
                  <Portfolio />
                  <div className="space30" />
                  <Testimonial />
                  <div className="space30" />
                  <Blog />
                  <div className="space60" />
                  <Contact />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </BaseLayout>
  )
}

export default Demo5Page

export {Head} from "@/components/PageTitle"