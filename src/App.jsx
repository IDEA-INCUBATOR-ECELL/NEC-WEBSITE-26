import { useState, useCallback, Suspense } from 'react';
import SequenceLoader from './components/SequenceLoader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import MentorsSection from './components/MentorsSection';
import DelegationSection from './components/DelegationSection';
import ShapersSection from './components/ShapersSection';
import Footer from './components/Footer';
import WaterLayer from './components/WaterLayer';

/*  Page order follows the flow a first-time visitor needs:
    what the event is → who backs the club → who's going → who built it.  */
function Site() {
  const [ready, setReady] = useState(false);
  const handleComplete = useCallback(() => setReady(true), []);

  return (
    <>
      {/* Scroll-driven water caustics, behind everything, click-through */}
      <WaterLayer />

      {!ready && (
        <Suspense fallback={null}>
          <SequenceLoader onComplete={handleComplete} />
        </Suspense>
      )}

      {ready && (
        <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
          <Navbar />

          <main>
            <HeroSection />
            <AboutSection />
            <MentorsSection />
            <DelegationSection />
            <ShapersSection />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default function App() {
  return <Site />;
}
