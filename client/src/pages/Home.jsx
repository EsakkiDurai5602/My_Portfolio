import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Coding from '../components/Coding';
import Education from '../components/Education';
import Certifications from '../components/Certifications';
import GitHubSection from '../components/GitHubSection';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <div className="fade-in">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Coding />
      <Education />
      <Certifications />
      <GitHubSection />
      <Contact />
    </div>
  );
};

export default Home;
