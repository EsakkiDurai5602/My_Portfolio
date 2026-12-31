import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { useResumeDownload } from './hooks/useResumeDownload';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { downloading, status, triggerDownload, clearStatus } = useResumeDownload();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col justify-between overflow-x-clip">
        <AmbientBackground />

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main-content" className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  onDownloadResume={triggerDownload}
                  isDownloadingResume={downloading}
                />
              }
            />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route
              path="*"
              element={
                <Home
                  onDownloadResume={triggerDownload}
                  isDownloadingResume={downloading}
                />
              }
            />
          </Routes>
        </main>

        <Footer
          onDownloadResume={triggerDownload}
          isDownloadingResume={downloading}
        />

        <Toast toast={status} onClose={clearStatus} />
      </div>
    </MotionConfig>
  );
}

export default App;
