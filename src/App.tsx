import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Principles } from './components/sections/Principles';
import { Projects } from './components/sections/Projects';
import { PublishedAppsCta } from './components/sections/PublishedAppsCta';
import { Skills } from './components/sections/Skills';
import { BackgroundEffects } from './components/ui/BackgroundEffects';
import { ScrollToTop } from './components/ui/ScrollToTop';
import { ToastProvider } from './components/ui/ToastProvider';

/**
 * Page composition only — every section owns its own content, layout and
 * data imports. Section order matches the primary navigation.
 */
export default function App() {
  return (
    <ToastProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <BackgroundEffects />

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <PublishedAppsCta />
        <Skills />
        <Principles />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </ToastProvider>
  );
}
