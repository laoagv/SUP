import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import WrkSpNaMoyku from './Components/Workspaces/WrkSpNaMoyku'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import WrkSpMoyka from './Components/Workspaces/WrkSpMoyka'
import WrkSpSuchka from './Components/Workspaces/WrkSpSuchka'
import WrkChoose from './Components/Workspaces/WrkChoose'
import WrkSpNahuy from './Components/Workspaces/WrkSpNahuy'

function App() {

  return (
      <Router>
          <Routes>
              <Route path="/napomoyku" element={<WrkSpNaMoyku />}/>
              <Route path="/pomoyka" element={<WrkSpMoyka />}/>
              <Route path="/korobka" element={<WrkSpNahuy />}/>
              <Route path="/suchka" element={<WrkSpSuchka />}/>
              <Route path="/" element={<WrkChoose />}/>
          </Routes>

      </Router>
  )
}

export default App
