import React from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import "./App.css"
import Login from './pages/Login'
import ProtectedRoutes from './components/ProtectedRoutes'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/dashboard' element={<ProtectedRoutes>
        <Dashboard/>
      </ProtectedRoutes>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App