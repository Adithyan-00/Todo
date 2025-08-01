import React from "react"
import { Routes , Route } from "react-router-dom"
import Home from "./Home"
import Data from "./Data"
import Counter from "./count"

function App() {

  return (
    <>
  
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/data" element={<Data/>}/>
        <Route path="/count" element={<Counter/>}/>
    </Routes>
      
    </>
  )
}

export default App
