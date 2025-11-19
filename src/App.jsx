// src/App.jsx
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroAbout from "./components/HeroAbout";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Navbar />
      <section id="hero" data-aos="fade-up" data-aos-mirror="true">
        <HeroAbout />
      </section>
      <section id="projects" data-aos="fade-up" data-aos-mirror="true">
        <Projects />
      </section>
      <section id="skills" data-aos="fade-up" data-aos-mirror="true">
        <Skills />
      </section>
      <section id="contact" data-aos="fade-up" data-aos-mirror="true">
        <Contact />
      </section>
      <Footer />
    </Router>
  );
}
