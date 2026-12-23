import { useState } from 'react'

import './App.css'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import MenuHighlights from './components/MenuHighlights'
import OurStory from './components/OurStory'
import OpeningHours from './components/OpeningHours'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Menu from './components/Menu'

function App() {
  return(
    <div>
      <NavBar />
      <div id="home">
        <Hero />
      </div>
      <Intro />
      <MenuHighlights />
      <div id="OurStory">
        <OurStory />
      </div>
      <div id="menu">
        <Menu />
      </div>
      <OpeningHours />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  )
}

export default App
