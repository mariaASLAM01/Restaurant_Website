import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import About from "./routes/About";
import Contact from "./routes/Contact";
import Features from "./routes/Features";
import PopularDishes from './components/PopularDishes';
import StatsSection from './components/StatsSection';
import OurTeam from './components/OurTeam';
const App = () => {
  return (
    <>
      
      {/* <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
         <Route path="/Features" element={<Features />} />
          
      </Routes> */}
      <Home/>
    

    </>
  )
}

export default App
