import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import AboutAll from './pages/AboutAll';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-cream text-ink">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/about" replace />} />
              <Route path="/about" element={<AboutAll />} />
              <Route path="*" element={<Navigate to="/about" replace />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
