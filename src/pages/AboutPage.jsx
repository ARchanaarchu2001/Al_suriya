import React from 'react'
import AboutImageSplit from '../components/about/AboutImageSplit'
import AboutIntroStats from '../components/about/AboutIntroStats'
import MissionVisionCards from '../components/about/MissionVisionCards'
import WhyChooseUs from '../components/about/WhyChooseUs'
import AboutCTA from '../components/about/AboutCTA'

function AboutPage() {
  return (
    <div>
        <AboutImageSplit />
        <AboutIntroStats/>
        <MissionVisionCards/>
        <WhyChooseUs/>
        <AboutCTA/>
    </div>
  )
}

export default AboutPage