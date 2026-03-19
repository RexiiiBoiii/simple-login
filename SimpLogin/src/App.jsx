import { useState } from 'react'
import Login from './login'
import Menu from './home'
import './App.css'
import {Routes ,Route} from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;