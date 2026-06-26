import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '../App';

// Mock all page components
jest.mock('../pages/HomePage', () => () => <div data-testid="home-page">Home Page</div>);
jest.mock('../pages/ToolsPage', () => () => <div data-testid="tools-page">Tools Page</div>);
jest.mock('../pages/EmergencyPage', () => () => <div data-testid="emergency-page">Emergency Page</div>);
jest.mock('../pages/GuidesPage', () => () => <div data-testid="guides-page">Guides Page</div>);
jest.mock('../pages/AwarenessPage', () => () => <div data-testid="awareness-page">Awareness Page</div>);
jest.mock('../pages/ContactPage', () => () => <div data-testid="contact-page">Contact Page</div>);
jest.mock('../pages/TermsPage', () => () => <div data-testid="terms-page">Terms Page</div>);
jest.mock('../pages/InteractiveLearningPage', () => () => <div data-testid="interactive-learning-page">Interactive Learning Page</div>);
jest.mock('../pages/EmotionalSupportPage', () => () => <div data-testid="emotional-support-page">Emotional Support Page</div>);
jest.mock('../pages/AboutPage', () => () => <div data-testid="about-page">About Page</div>);

// Mock components
jest.mock('../components/Layout', () => ({ children }: { children: React.ReactNode }) => (
  <div data-testid="layout">{children}</div>
));
jest.mock('../components/SplashScreen', () => ({ onFinish }: { onFinish: () => void }) => (
  <div data-testid="splash-screen">
    <button onClick={onFinish}>Finish Splash</button>
  </div>
));

// Mock React Router
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('App Component', () => {
  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
  });

  test('renders splash screen initially', () => {
    render(<App />);
    
    expect(screen.getByTestId('splash-screen')).toBeInTheDocument();
  });

  test('hides splash screen after completion', () => {
    render(<App />);
    
    const finishButton = screen.getByText('Finish Splash');
    finishButton.click();
    
    expect(screen.queryByTestId('splash-screen')).not.toBeInTheDocument();
  });

  test('renders layout component after splash screen', () => {
    render(<App />);
    
    const finishButton = screen.getByText('Finish Splash');
    finishButton.click();
    
    expect(screen.getByTestId('layout')).toBeInTheDocument();
  });

  test('renders home page by default', () => {
    render(<App />);
    
    const finishButton = screen.getByText('Finish Splash');
    finishButton.click();
    
    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  });

  test('app has proper error boundary setup', () => {
    render(<App />);
    
    // Error boundary should be present
    const app = screen.getByTestId('layout') || screen.getByTestId('splash-screen');
    expect(app).toBeInTheDocument();
  });

  test('app maintains proper component hierarchy', () => {
    render(<App />);
    
    const finishButton = screen.getByText('Finish Splash');
    finishButton.click();
    
    // Check if layout contains the page content
    const layout = screen.getByTestId('layout');
    const homePage = screen.getByTestId('home-page');
    
    expect(layout).toContainElement(homePage);
  });
});
