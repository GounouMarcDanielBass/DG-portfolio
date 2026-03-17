import React from 'react'
import Bars from '@/assets/img/icons/bars-icons1.svg'
import Mail1 from '@/assets/img/icons/mail1.svg'
import Logo from '@/assets/img/logo/logo1.png'
import Logo2 from '@/assets/img/logo/logo2.png'
import { useState } from 'react'
import { Col, Container, Form, Offcanvas, Row } from 'react-bootstrap'
import { FaFacebook, FaInstagram, FaLinkedinIn, FaPinterestP, FaYoutube } from 'react-icons/fa6'
import ThemeToggle from './ThemeToggle'
import {Link, navigate} from "gatsby"
import { useAuth } from '../lib/AuthContext'


const TopNav = () => {
  const [show, setShow] = useState(false)
  const { user, loading, isAdmin, signOut } = useAuth()

  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)

  return (
    <>
      <header>
        <div className="header-area homepage1 header header-sticky " id="header">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="header-elements">
                  <div className="site-logo">
                    <Link to="/">
                      <img src={Logo} alt="" />
                    </Link>
                  </div>
                  <div className="btn-area d-lg-flex align-items-center">
                    <ThemeToggle />
                    
                    {!loading && (
                      user ? (
                        <div className="auth-user-initials ms-3 me-3" 
                             onClick={() => isAdmin ? navigate('/admin/dashboard') : navigate('/profile')}
                             style={{
                               width: '40px',
                               height: '40px',
                               borderRadius: '50%',
                               background: 'var(--ztc-primary-primary-1)',
                               color: '#fff',
                               display: 'flex',
                               alignItems: 'center',
                               justifyContent: 'center',
                               cursor: 'pointer',
                               fontWeight: 'bold',
                               fontSize: '14px',
                               border: '2px solid rgba(255,255,255,0.1)',
                               textTransform: 'uppercase'
                             }}>
                          {user.email?.substring(0, 2) || '??'}
                        </div>
                      ) : (
                        <Link to="/login" className="vl-btn1 ms-3 me-3" style={{ padding: '8px 20px' }}>
                          LOGIN
                        </Link>
                      )
                    )}

                    <a href="#list-item-8" className="vl-btn1">
                      HIRE ME&nbsp;
                      <span>
                        <img src={Mail1} alt="" />
                      </span>
                    </a>

                    <button onClick={handleShow} className="hamburger_menu" data-bs-toggle="offcanvas" role="button" aria-controls="offcanvasMenu">
                      <img src={Bars} alt="" />
                    </button>
                  </div>

                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </header>

      <Offcanvas show={show} onHide={handleClose} placement="end" scroll={true} className="header-site-icon">
        <div className="slide-bar slide-bar1" style={{ padding: '50px' }}>
          <div className="sidebar-info">
            <div className="sidebar-logo">
              <Link to="/">
                <img src={Logo2} alt="logo" />
              </Link>
            </div>
            <div className="sidebar-content">
              <ul>
                <li>
                  <a href="#list-item-1">Home</a>
                </li>
                <li>
                  <a href="#list-item-2">About Us</a>
                </li>
                <li>
                  <a href="#list-item-3">service</a>
                </li>
                <li>
                  <a href="#list-item-4">Skill</a>
                </li>
                <li>
                  <a href="#list-item-5">Portfolio</a>
                </li>
                <li>
                  <a href="#list-item-6">Testimonial</a>
                </li>
                <li>
                  <a href="#list-item-7">Blogs</a>
                </li>
                <li>
                  <a href="#list-item-8">Contact</a>
                </li>
              </ul>
            </div>
            <div className="space32" />
            <div className="space16" />
            <div className="btn-area">
              <Link to="" className="vl-btn1">
                Get in touch now <img src={Mail1} alt="" />
              </Link>
            </div>
            <div className="space40" />
            <div className="social-link-area">
              <h3 className="sidebar-heading">Social Links</h3>
              <ul>
                <li>
                  <Link to="">
                    <FaFacebook className="fa-brands" />
                  </Link>
                  <Link to="">
                    <FaInstagram className="fa-brands" />
                  </Link>
                  <Link to="">
                    <FaLinkedinIn className="fa-brands" />
                  </Link>
                  <Link to="">
                    <FaPinterestP className="fa-brands" />
                  </Link>
                  <Link to="">
                    <FaYoutube className="fa-brands" />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space40" />
            <div className="form-area" style={{ width: '90%' }}>
              <h3>Subscribe To Newsletter</h3>
              <Form>
                <input type="text" placeholder="Email Address*" />
                <button type="submit" className="vl-btn1" style={{ fontSize: '15px' }}>
                  subscribe
                </button>
              </Form>
            </div>
          </div>
        </div>
      </Offcanvas>
    </>
  )
}

export default TopNav
