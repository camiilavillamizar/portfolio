import { useState } from 'react'
import About from './sections/About/About'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <About />
    </main>
  )
}

export default App
