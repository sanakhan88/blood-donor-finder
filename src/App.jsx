import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BecomeDonor from "./pages/BecomeDonor";
import FindBlood from "./pages/FindBlood";
import EmergencyRequests from "./pages/EmergencyRequests";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import DonorDetails from "./pages/DonorDetails";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

function App() {

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    }, [darkMode]);

  return (
    <BrowserRouter>
      <Navbar
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/become-donor" element={<BecomeDonor />} />
        <Route path="/find-blood" element={<FindBlood />} />
        <Route path="/requests" element={<EmergencyRequests />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/donor/:id" element={<DonorDetails />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;