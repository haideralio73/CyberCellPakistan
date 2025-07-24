import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import EmergencyPage from './pages/EmergencyPage';
import GuidesPage from './pages/GuidesPage';
import AwarenessPage from './pages/AwarenessPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/awareness" element={<AwarenessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;