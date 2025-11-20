import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import LearningMaterialsPage from './pages/LearningMaterialsPage';
import MapsPage from './pages/MapsPage';
import SchedulingPage from './pages/SchedulingPage';
import { useEffect } from 'react';

// Scroll to top component for route changes
function ScrollToTopOnMount() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTopOnMount />
        <div className="min-h-screen bg-dirty-white dark:bg-matte-black transition-colors duration-500">
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learning-materials" element={<LearningMaterialsPage />} />
            <Route path="/maps" element={<MapsPage />} />
            <Route path="/academy" element={<SchedulingPage />} />
          </Routes>
          <Footer />
          <ScrollToTop />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
