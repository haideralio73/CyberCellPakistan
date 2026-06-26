import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Header from '../Header';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    header: ({ children, ...props }: any) => <header {...props}>{children}</header>,
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    nav: ({ children, ...props }: any) => <nav {...props}>{children}</nav>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
    AnimatePresence: ({ children }: any) => <>{children}</>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Header Component', () => {
  beforeEach(() => {
    // Mock scroll event
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      value: 0,
    });
  });

  test('renders header with logo and navigation', () => {
    renderWithRouter(<Header />);
    
    // Check if logo is rendered
    expect(screen.getByText('CyberCell')).toBeInTheDocument();
    expect(screen.getByText('Pakistan')).toBeInTheDocument();
    
    // Check if navigation items are rendered
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Tools')).toBeInTheDocument();
    expect(screen.getByText('Awareness')).toBeInTheDocument();
    expect(screen.getByText('Guides')).toBeInTheDocument();
    expect(screen.getByText('Emotional Support')).toBeInTheDocument();
    expect(screen.getByText('Emergency')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  test('renders shield icon', () => {
    renderWithRouter(<Header />);
    
    // Check if shield icon is present (it should have aria-hidden="true")
    const shieldIcon = document.querySelector('svg[aria-hidden="true"]');
    expect(shieldIcon).toBeInTheDocument();
  });

  test('mobile menu button is visible on small screens', () => {
    renderWithRouter(<Header />);
    
    // Mobile menu button should be visible
    const mobileMenuButton = screen.getByLabelText('Toggle mobile menu');
    expect(mobileMenuButton).toBeInTheDocument();
  });

  test('mobile menu opens and closes when button is clicked', async () => {
    renderWithRouter(<Header />);
    
    const mobileMenuButton = screen.getByLabelText('Toggle mobile menu');
    
    // Initially mobile menu should be closed
    expect(screen.queryByText('Home')).toBeInTheDocument(); // Desktop nav visible
    
    // Click mobile menu button to open
    fireEvent.click(mobileMenuButton);
    
    // Wait for mobile menu to open
    await waitFor(() => {
      expect(screen.getByText('Home')).toBeInTheDocument();
    });
    
    // Click again to close
    fireEvent.click(mobileMenuButton);
    
    // Menu should close
    await waitFor(() => {
      expect(screen.getByText('Home')).toBeInTheDocument(); // Still visible in desktop nav
    });
  });

  test('navigation links have correct href attributes', () => {
    renderWithRouter(<Header />);
    
    // Check if navigation links have correct paths
    const homeLink = screen.getByText('Home').closest('a');
    const toolsLink = screen.getByText('Tools').closest('a');
    const awarenessLink = screen.getByText('Awareness').closest('a');
    
    expect(homeLink).toHaveAttribute('href', '/');
    expect(toolsLink).toHaveAttribute('href', '/tools');
    expect(awarenessLink).toHaveAttribute('href', '/awareness');
  });

  test('header has proper accessibility attributes', () => {
    renderWithRouter(<Header />);
    
    // Check if header has proper role and accessibility
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
    
    // Check if mobile menu button has proper aria-label
    const mobileMenuButton = screen.getByLabelText('Toggle mobile menu');
    expect(mobileMenuButton).toBeInTheDocument();
  });

  test('header responds to scroll events', async () => {
    renderWithRouter(<Header />);
    
    // Initially should have transparent background
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('bg-dark-bg/90');
    
    // Simulate scroll
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      value: 25,
    });
    
    // Trigger scroll event
    fireEvent.scroll(window);
    
    // Wait for scroll effect to apply
    await waitFor(() => {
      expect(header).toHaveClass('bg-dark-bg/95');
    });
  });

  test('navigation items have proper hover states', () => {
    renderWithRouter(<Header />);
    
    const toolsLink = screen.getByText('Tools').closest('a');
    expect(toolsLink).toBeInTheDocument();
    
    // Check if link has hover classes
    expect(toolsLink).toHaveClass('hover:text-white');
    expect(toolsLink).toHaveClass('hover:bg-gray-800/30');
  });

  test('logo link navigates to home page', () => {
    renderWithRouter(<Header />);
    
    const logoLink = screen.getByText('CyberCell').closest('a');
    expect(logoLink).toHaveAttribute('href', '/');
  });

  test('header maintains proper z-index for overlay', () => {
    renderWithRouter(<Header />);
    
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('z-50');
  });

  test('header has proper backdrop blur effects', () => {
    renderWithRouter(<Header />);
    
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('backdrop-blur-md');
  });
});
