import { useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import Resume from './pages/Resume';
import Cv from './pages/Cv';
import CaseStudy from './pages/CaseStudy';
import { useTheme } from './hooks/useTheme';

function RouteScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';

    if (hash) {
      const id = hash.replace('#', '');
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ block: 'start' });
          root.style.scrollBehavior = previous;
        });
      });
      return () => {
        cancelAnimationFrame(frame);
        root.style.scrollBehavior = previous;
      };
    }

    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
    return undefined;
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = useCallback(
    (id) => {
      if (location.pathname !== '/') {
        navigate(`/#${id}`);
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [location.pathname, navigate]
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <RouteScroll />
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onNavigate={goToSection} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onNavigate={(id) => {
          setPaletteOpen(false);
          goToSection(id);
        }}
        theme={theme}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
