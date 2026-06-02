import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import AddTask from './components/AddTask'
import List from './components/List'
import UpdateTask from './components/updatetask'
import Singup from './components/Singup'
import Login from './components/Login'
import Protected from './components/Protected'


function App() {
  
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Protected><List/></Protected>} />
        <Route path="/add" element={<Protected><AddTask /></Protected>} />
        <Route path="/update/:id" element={<UpdateTask/>} />
        <Route path="/signUp" element={<Singup/>} />
        <Route path="/login" element={<Login/>}/>
        

    </Routes>
    </>
  )
}

export default App
