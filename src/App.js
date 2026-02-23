import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home/Home";
import Signin from "./components/Signin/Singin";
import Signup from "./components/Signup/Signup";
import Profile from "./components/Profile/Profile";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Navbar from "./components/Navbar/Navbar";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";





function App() {
  return (
    <BrowserRouter>

      <Navbar />
  
      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/Signin" element={<Signin />} />
       <Route path="/Signup" element={<Signup />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>


    </BrowserRouter>
  );
}

export default App;
