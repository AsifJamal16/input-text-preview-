import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import InputPriview from './Input_Preview/InputPriview'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <InputPriview></InputPriview>
    </>
  )
}

export default App
