import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Register from './components/Register'
import Navlinks from './components/Navlinks'
import Chatbox from './components/Chatbox'
import Chatlist from './components/Chatlist'

function App() {
  
  return (
    <>
    <Navlinks/>
    <Chatlist/>
    <Chatbox/>
    <Login/>
    <Register/>

     <div className='font-bold text-8xl text-green-800'> Hi</div>
    </>
  )
}

export default App
