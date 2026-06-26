import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import HomePage from '../HomePage';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('HomePage Component', () => {
  test('renders hero section with main heading', () => {
    renderWithRouter(<HomePage />);
    
    const mainHeading = screen.getByText("Pakistan's Digital Defense Force");
    expect(mainHeading).toBeInTheDocument();
    expect(mainHeading.tagName).toBe('H1');
  });

  test('renders call-to-action buttons', () => {
    renderWithRouter(<HomePage />);
    
    expect(screen.getByText('Report a Cybercrime')).toBeInTheDocument();
    expect(screen.getByText('Download Free Security Tools')).toBeInTheDocument();
    expect(screen.getByText('Cyber Awareness Hub')).toBeInTheDocument();
  });

  test('CTA buttons have correct navigation links', () => {
    renderWithRouter(<HomePage />);
    
    const emergencyButton = screen.getByText('Report a Cybercrime').closest('a');
    const toolsButton = screen.getByText('Download Free Security Tools').closest('a');
    const awarenessButton = screen.getByText('Cyber Awareness Hub').closest('a');
    
    expect(emergencyButton).toHaveAttribute('href', '/emergency');
    expect(toolsButton).toHaveAttribute('href', '/tools');
    expect(awarenessButton).toHaveAttribute('href', '/awareness');
  });

  test('renders services section', () => {
    renderWithRouter(<HomePage />);
    
    expect(screen.getByText('Our Services')).toBeInTheDocument();
    expect(screen.getByText('Emotional Support Service')).toBeInTheDocument();
    expect(screen.getByText('Help in Case Preparation Service')).toBeInTheDocument();
  });
});
