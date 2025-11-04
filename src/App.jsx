import React from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'

function App() {

  return (
    <>

      <Navbar />
      <div className=" inset-0 -z-10 h-full w-full items-center px-5 py-12 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
     
        <Manager />
        <Footer />
      </div>
    </>
  )

}

export default App
