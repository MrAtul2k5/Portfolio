import React from 'react'
import Navbar from './components/Navbar'
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Projects from './components/Projects';
import Sponsor from './components/Sponsor';
import Formm from './components/Formm';


const App = () => {
  return (
    <div>
      <Navbar/>
      <Formm/>
      <About/>
      <Skills/>
      <Projects/>
      <Sponsor/>
      <Footer/>
      
    </div>
  )
}

export default App;
