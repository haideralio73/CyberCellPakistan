import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { ResponsiveProvider } from './contexts/ResponsiveContext';

// Remove all duplicate imports and keep only this one:
import SplashScreen from './components/SplashScreen';

// Make sure you don't have any other SplashScreen imports
// Lazy load page components
const HomePage = lazy(() => import('./pages/HomePage'));
const ToolsPage = lazy(() => import('./pages/ToolsPage'));
const EmergencyPage = lazy(() => import('./pages/EmergencyPage'));
const GuidesPage = lazy(() => import('./pages/GuidesPage'));
const AwarenessPage = lazy(() => import('./pages/AwarenessPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const InteractiveLearningPage = lazy(() => import('./pages/InteractiveLearningPage'));
const EmotionalSupportPage = lazy(() => import('./pages/EmotionalSupportPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark-bg flex items-center justify-center">
          <div className="text-center p-8">
            <h1 className="text-2xl font-bold text-red-400 mb-4">Something went wrong</h1>
            <p className="text-gray-400 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-pulse text-cyan-400 text-xl">Loading...</div>
  </div>
);

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ErrorBoundary>
      {showSplash && (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      )}
      <ResponsiveProvider>
        <Router>
          <Layout>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tools" element={<ToolsPage />} />
                <Route path="/emergency" element={<EmergencyPage />} />
                <Route path="/guides" element={<GuidesPage />} />
                <Route path="/awareness" element={<AwarenessPage />} />
                <Route path="/interactive-learning" element={<InteractiveLearningPage />} />
                <Route path="/emotional-support" element={<EmotionalSupportPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </Router>
      </ResponsiveProvider>
    </ErrorBoundary>
  );
}

export default App;