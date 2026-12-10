// App.jsx
import React, { useState } from 'react'
import Card from './Card'

const App = () => {
  
  return (
    <div className='flex items-center justify-center h-screen w-full bg-slate-100 flex-col gap-10'>
      <Card n='Ashu' a={21}/>
      <Card n='Ansh' a={14}/>
    </div>
  )
}

export default App