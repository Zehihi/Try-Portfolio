import React from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-gray-100">
      <Header />
      <main className="pt-20 overflow-hidden">
        <Hero />
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          <Projects />
          <About />
          <Contact />
        </div>
      </main>
    </div>
  )
}

export default App
