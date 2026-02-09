import { useState, useEffect } from 'react'
import Loader from './components/Layout/Loader'
import Cursor from './components/Layout/Cursor'
import CanvasBackground from './components/Layout/CanvasBackground'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import HomePage from './pages/HomePage'
import './App.css'

export default function App() {
  const [loaderVisible, setLoaderVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoaderVisible(false), 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="antialiased selection:bg-accent/30 selection:text-accent">
      {loaderVisible && <Loader />}

      <Cursor />
      <CanvasBackground />

      <Navbar />

      <main className="relative z-10 w-full">
        <HomePage />
        <Footer />
      </main>
    </div>
  )
}
