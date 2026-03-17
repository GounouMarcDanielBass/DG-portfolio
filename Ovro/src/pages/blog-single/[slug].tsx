import BlogDetails from './components/BlogDetails'
import SidebarPage from '@/components/SidebarPage'
import TopNav from '@/components/TopNav'
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import BaseLayout from "@/components/BaseLayout";

const BlogSinglePage = (props: any) => {
  // Use slug from params (File System Route API)
  const slug = props.params?.slug;
  
  return (
    <BaseLayout>
      <div className="body1">
        <TopNav />
        <div className="main-hero-area parallaxie">
          <Container>
            <Row>
              <Col lg={4}>
                <div className="personal-contact-box">
                  <SidebarPage />
                </div>
              </Col>
              <Col lg={8}>
                <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex={0}>
                  <BlogDetails pageContext={{ slug }} location={props.location} />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </BaseLayout>
  )
}

export default BlogSinglePage