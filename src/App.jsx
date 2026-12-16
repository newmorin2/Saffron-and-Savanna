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

function App() {
  return(
    <div>
      <NavBar />
      <Hero />
      <Intro />
      <MenuHighlights />
      <OurStory />
      <OpeningHours />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
