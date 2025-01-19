import React from 'react'
import HeroSection from './HeroSection'
import iphone from '../../assets/iphone-14-pro.webp'
import mac from '../../assets/mac-system-cut.jfif'
import FeaturedProducts from './FeaturedProducts'

function Home() {
  return (
    <div>
      <HeroSection title="iPhone 17 pro" subtitle="Lorem epsum" link="/" image={iphone}/>
      <FeaturedProducts />
      <HeroSection title="MacBook Latest" subtitle="Lorem epsum adsffds " link="/" image={mac}/>
    </div>
  )
}

export default Home
