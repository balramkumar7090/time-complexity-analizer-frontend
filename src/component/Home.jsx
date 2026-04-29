import React from 'react'
import Navbar from '../pages/Navbar'
import Hero from '../pages/Hero'
import Footer from '../pages/Footer'
import Analyzer from '../pages/Analizer'
import Payment from './Payment'
import Editor from './Editor'



const Home = () => {
  return (
    <div>
        <Navbar />
        <Hero />
        <Analyzer />
        <Payment />
        <Editor />
        <Footer />
    </div>
  )
}

export default Home