import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import { Component } from 'react'
import DemoCmponent from './components/DemoCmponent'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Header/>
    <DemoCmponent/>
    <Footer/>

   </div>
  )
}

export default App
