import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import DataGrid from './components/DataGrid'
import Manifesto from './components/Manifesto'
import Services from './components/Services'
import Projects from './components/Projects'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="app">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <AnimatePresence mode="wait">
        {activeSection === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero />
            <DataGrid />
            <Manifesto />
          </motion.div>
        )}
        
        {activeSection === 'projetos' && (
          <motion.div
            key="projetos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Projects />
          </motion.div>
        )}
        
        {activeSection === 'servicos' && (
          <motion.div
            key="servicos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Services />
          </motion.div>
        )}
        
        {activeSection === 'contato' && (
          <motion.div
            key="contato"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ContactForm />
          </motion.div>
        )}
      </AnimatePresence>
      
      <Footer />
    </div>
  )
}

export default App
