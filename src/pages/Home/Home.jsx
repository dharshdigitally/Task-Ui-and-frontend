import React from 'react'
import Banner from './HeroBanner'
import LatestNews from './LatestNews'
import WebSpecials from './WebSpecials'
import Trending from './Trending'
import Leaders from './Leaders'

const Home = () => {
  return (
    <div>
      <Banner/>
      <LatestNews/>
      <WebSpecials/>
      <Trending/>
      <Leaders/>
    </div>
  )
}

export default Home
