import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from "../Components/Footer"
import HeroImg2 from '../Components/HeroImg2';
import AboutContent from '../Components/AboutContent';
import Experience from '../Components/Experience';
import Education from '../Components/Education';
import Skills from '../Components/Skills';

const About = () => {
  return (
    <div>
      <Navbar/>
      <HeroImg2 heading = "ABOUT ME" text="Data professional with 2+ years of experience in machine learning, data analysis and LLM training and evaluation."/>
      <AboutContent/>
      <Experience/>
      <Education/>
      <Skills/>
      <Footer/>
    </div>
  )
}

export default About
