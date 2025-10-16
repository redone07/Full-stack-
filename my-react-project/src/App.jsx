import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bienvenue from './Bienvenue'
import Counter from './Counter'
function App() {

  return (
    <>
      <Counter/>
      <Bienvenue name="alice"/>
    </>
  )
}

export default App