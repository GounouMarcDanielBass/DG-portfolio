import React from 'react'
import Hero from '@/assets/img/all-images/hero/hero-img1.png'
import Download from '@/assets/img/icons/download1.svg'
import Sicon1 from '@/assets/img/icons/s-icon1.svg'
import Sicon2 from '@/assets/img/icons/s-icon2.svg'
import Sicon3 from '@/assets/img/icons/s-icon3.svg'
import Sicon4 from '@/assets/img/icons/s-icon4.svg'
import Sicon5 from '@/assets/img/icons/s-icon5.svg'
import {Link} from "gatsby"
import { currentYear } from '@/helper/constants'

const SidebarPage = () => {

  return (
    <>
      <div className="reveal-item  rounded img1 image-anime" data-aos="reveal-item">
        <div className="reveal-animation reveal-end reveal-primary aos" data-aos="reveal-end" />
        <img className="w-100" src={Hero} alt="image" />
      </div>
      <div className="space18" />
      <h3>Gounou Marc Daniel</h3>
      <div className="space16" />
      <p>Hi, I’m Marc Daniel, a passionate Software Engineer and Full Stack Developer with 4 years of experience building robust and scalable applications.</p>
      <div className="space32" />
      <ul>
        <li>
          <Link to="">
            <img src={Sicon1} alt="" />
          </Link>
        </li>
        <li>
          <Link to="">
            <img src={Sicon2} alt="" />
          </Link>
        </li>
        <li>
          <Link to="">
            <img src={Sicon3} alt="" />
          </Link>
        </li>
        <li>
          <Link to="">
            <img src={Sicon4} alt="" />
          </Link>
        </li>
        <li>
          <Link to="" className="m-0">
            <img src={Sicon5} alt="" />
          </Link>
        </li>
      </ul>
      <div className="space44" />
      <div className="btn-area1 text-center">
        <Link to="" target="_blank" download className="vl-btn1">
          Download Now <img src={Download} alt="" />
        </Link>
      </div>
      <div className="space30" />
      <p>© {currentYear} OVRO. All Rights Reserved.</p>
    </>
  )
}

export default SidebarPage
