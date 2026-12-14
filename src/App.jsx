import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import './App.css'
import Header from './components/Header.jsx'
import Navbar from './components/Navbar.jsx'
import Content from './components/Content.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Content />
      <Navbar />
      <Header />
    </>
  )
}

export default App
