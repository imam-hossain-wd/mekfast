import { FeaturedServices } from '@/components/view/FeaturedServices/FeaturedServices';
import Hero from '@/components/view/Hero/hero'
import { Maps } from '@/components/view/Maps/Maps';
import Projects from '@/components/view/Projects/Projects';
import Reviews from '@/components/view/Reviews/Reviews';
import ServiceAreas from '@/components/view/ServiceAreas/ServiceAreas'
import WhoWeAre from '@/components/view/WhoWeAre/WhoWeAre'
import WhyChooseUs from '@/components/view/WhyChooseUs/WhyChooseUs'
import React from 'react'
import HowItWorks from '@/components/view/HowItWorks/HowItWorks';
import OnsiteMobileMechanic from '@/components/view/OnsiteMobileMechanic/OnsiteMobileMechanic';
import { BatteryCarousel } from '@/components/view/BatteryCarousel/BatteryCarousel';
import BrandsWeService from '@/components/view/BrandsWeServe/BrandsWeServe';

export default function HomePage() {
  return (
    <div>
        <Hero />
        <HowItWorks />
        <BatteryCarousel />
        <FeaturedServices />
        <WhoWeAre />
        <WhyChooseUs />
        <OnsiteMobileMechanic />
        <BrandsWeService />
        <ServiceAreas />
        <Projects />
        <Maps />
        <Reviews />
    </div>
  )
}
