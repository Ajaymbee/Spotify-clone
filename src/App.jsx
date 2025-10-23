import './App.css'
import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Mainbar from './components/Mainbar'
import Footer from './components/Footer'

function App() {
  

  return (
    <div className='bg-black'>
      <div><Navbar /></div>
      <div className='flex gap-2'><Sidebar /><Mainbar/></div>
      <Footer></Footer>
    </div>

  )
}

export default App;
