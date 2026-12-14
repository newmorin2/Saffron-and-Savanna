import { useState } from 'react'

import './App.css'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import MenuHighlights from './components/MenuHighlights'
import OurStory from './components/OurStory'

function App() {
  return(
    <div>
      <NavBar />
      <Hero />
      <Intro />
      <MenuHighlights />
      <OurStory />
    </div>
  )
}

export default App
