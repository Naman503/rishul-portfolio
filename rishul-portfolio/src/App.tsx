import { lazy, Suspense } from 'react';
import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import './styles/global.css';

// Lazy load sections for better performance
const About = lazy(() => import('./components/About/About'));
const Education = lazy(() => import('./components/Education/Education'));
const Experience = lazy(() => import('./components/Experience/Experience'));
const Skills = lazy(() => import('./components/Skills/Skills'));
const Achievements = lazy(() => import('./components/Achievements/Achievements'));
const Contact = lazy(() => import('./components/Contact/Contact'));

const LoadingFallback = () => (
  <div style={{ 
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'var(--bg-primary)'
  }}>
    <div style={{ 
      width: '50px', 
      height: '50px', 
      border: '3px solid rgba(59, 130, 246, 0.3)',
      borderTop: '3px solid var(--primary-blue-light)',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}></div>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

function App() {
  return (
    <Layout>
      <Hero />
      <Suspense fallback={<LoadingFallback />}>
        <About />
        <Education />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </Suspense>
    </Layout>
  );
}

export default App;
