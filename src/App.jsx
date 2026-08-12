import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Students from "./pages/Student";
import NotFound from "./pages/NotFound";
import AllStudents from "./students/AllStudents";
import React from "react";
import AddStudent from "./students/AddStudents";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        <Route path="/students" element={<Students />}>
          <Route index element={<AllStudents />} />
          <Route path="all" element={<AllStudents />} />
          <Route path="add" element={<AddStudent />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;