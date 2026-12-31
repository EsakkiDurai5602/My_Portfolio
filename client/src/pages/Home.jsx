import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import ExperienceEducation from '../components/ExperienceEducation';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';

const Home = ({ onDownloadResume, isDownloadingResume }) => {
  return (
    <>
      <Hero
        onDownloadResume={onDownloadResume}
        isDownloadingResume={isDownloadingResume}
      />
      <About
        onDownloadResume={onDownloadResume}
        isDownloadingResume={isDownloadingResume}
      />
      <Skills />
      <Projects />
      <ExperienceEducation />
      <Achievements />
      <Contact />
    </>
  );
};

export default Home;
