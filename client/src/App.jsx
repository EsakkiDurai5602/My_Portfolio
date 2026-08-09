import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50 text-slate-800 dark:bg-dark-bg dark:text-dark-text transition-colors duration-300">
      {/* Sticky Top Navigation */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      {/* Central Page Layout */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
      </main>

      {/* Persistent Footer and Recruiter CTAs */}
      <Footer />
    </div>
  );
}

export default App;
