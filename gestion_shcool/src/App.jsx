import React from 'react'
/*import { useState } from 'react'*/
import Navbar from './Components/Navbar.jsx'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import Registration from './Pages/Register.jsx'
import Students from './Pages/Students.jsx'
import Teacher from './Pages/Teacher.jsx'
import Absences from './Pages/Absences.jsx'
import Notes from './Pages/Notes.jsx'
import Subjects from './Pages/Subjects.jsx'
import Reglement from './Pages/Reglement.jsx'
import Classes from './Pages/Classes.jsx'
import './css/input.css'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/registration' element={<Registration/>} />
        <Route path='/students' element={<Students/>} />
        <Route path='/teacher' element={<Teacher/>} />
        <Route path='/absences' element={<Absences/>} />
        <Route path='/notes' element={<Notes/>} />
        <Route path='/subjects' element={<Subjects/>} />
        <Route path='/reglement' element={<Reglement/>} />
        <Route path='/classes' element={<Classes/>} />
      </Routes>
    </>
  )
}

export default App
