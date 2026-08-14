import React from 'react'
import pic from "../assets/John.jpg";
import ding from "../assets/Ding.PNG";
import PopularDishes from '../components/PopularDishes';
import StatsSection from '../components/StatsSection';
import OurTeam from '../components/OurTeam';
import HeroSection from '../components/HeroSection';
import Contact from './Contact';
import Features from './Features';
import HeroBanner from '../components/HeroBanner';
import ImageTextBanner from '../components/ImageTextBanner';
import Reservation from '../components/Reservation';
const About = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-white via-white to-orange-100">

        {/* Navbar */}
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between border-b border-gray-200">
          <h1 className="text-xl font-bold tracking-tight">
            JADDAH 
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-[11px] text-gray-500">
            <a href="/#">HOME</a>
            <a href="/#about">ABOUT US</a>
            <a href="/#services">SERVICES</a>
            <a href="/#ourteam">TEAM</a>
            <a href="/#reservation">RESERVATION</a>
          </div>

          <button className="border border-gray-400 rounded-full px-4 py-1 text-[10px]">
            OUR MENU
          </button>
        </nav>
       {/* <HeroSection/> */}
       {/* <HeroBanner/> */}
       <ImageTextBanner/>
       <Contact/>
       <Features/>
      </div>
      <PopularDishes />
      <StatsSection />
      <OurTeam />
      <Reservation/>
    </>

  )
}

export default About
