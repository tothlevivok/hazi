import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import First from './First'
import Second from './Second'
import Third from './Third'
import Fourth from './Fourth'

function App() {
  return (
    <>
      <First title="Első feladat" text="Első feladat bekezdése"/>
      <Second />
      <Third />
      <Fourth />
    </>
  )
}

export default App
