import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import LoginForm from './Components/LoginForm'
import RegisterForm from './Components/RegisterForm'


function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Router>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/dashboard" element={
            <>
              <Header />
              <Footer />
            </>
          } />
        </Routes>
      </Router>
    </div>
  )
}

export default App
