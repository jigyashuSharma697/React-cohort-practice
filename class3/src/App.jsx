import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const App = () => {
  return (
    <div className="w-full h-screen flex flex-col bg-[#f8f9fb] text-slate-900 overflow-hidden">
      <Navbar />
      <Hero />
    </div>
  )
}

export default App