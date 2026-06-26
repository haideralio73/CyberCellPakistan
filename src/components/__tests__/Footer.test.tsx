import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Footer from '../Footer';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
    li: ({ children, ...props }: any) => <li {...props}>{children}</li>,
  },
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Footer Component', () => {
  test('renders footer with logo and branding', () => {
    renderWithRouter(<Footer />);
    
    // Check if logo and branding are rendered
    expect(screen.getByText('CyberCellPakistan')).toBeInTheDocument();
    expect(screen.getByText('Digital Defense Force')).toBeInTheDocument();
  });

  test('renders mission statement', () => {
    renderWithRouter(<Footer />);
    
    const missionText = screen.getByText(/Pakistan's Digital Defense Force - Protecting citizens from cyber threats through education, tools, and support./);
    expect(missionText).toBeInTheDocument();
  });

  test('renders social media link', () => {
    renderWithRouter(<Footer />);
    
    const instagramLink = screen.getByText('Follow Us');
    expect(instagramLink).toBeInTheDocument();
    expect(instagramLink.closest('a')).toHaveAttribute('href', 'https://instagram.com/cybercell_pakistan');
    expect(instagramLink.closest('a')).toHaveAttribute('target', '_blank');
    expect(instagramLink.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('renders quick links section', () => {
    renderWithRouter(<Footer />);
    
    // Check if quick links section title is rendered
    expect(screen.getByText('Quick Links')).toBeInTheDocument();
    
    // Check if all quick links are rendered
    expect(screen.getByText('Security Tools')).toBeInTheDocument();
    expect(screen.getByText('Emergency Help')).toBeInTheDocument();
    expect(screen.getByText('Safety Guides')).toBeInTheDocument();
    expect(screen.getByText('Awareness Center')).toBeInTheDocument();
    expect(screen.getByText('Terms & Conditions')).toBeInTheDocument();
    expect(screen.getByText('About Us')).toBeInTheDocument();
  });

  test('quick links have correct navigation paths', () => {
    renderWithRouter(<Footer />);
    
    const securityToolsLink = screen.getByText('Security Tools').closest('a');
    const emergencyHelpLink = screen.getByText('Emergency Help').closest('a');
    const safetyGuidesLink = screen.getByText('Safety Guides').closest('a');
    
    expect(securityToolsLink).toHaveAttribute('href', '/tools');
    expect(emergencyHelpLink).toHaveAttribute('href', '/emergency');
    expect(safetyGuidesLink).toHaveAttribute('href', '/guides');
  });

  test('renders contact support section', () => {
    renderWithRouter(<Footer />);
    
    expect(screen.getByText('Contact Support')).toBeInTheDocument();
  });

  test('renders WhatsApp contact information', () => {
    renderWithRouter(<Footer />);
    
    const phoneNumber = screen.getByText('+92 321 9848276');
    expect(phoneNumber).toBeInTheDocument();
    
    const whatsappText = screen.getByText('WhatsApp 24/7');
    expect(whatsappText).toBeInTheDocument();
    
    const phoneLink = phoneNumber.closest('a');
    expect(phoneLink).toHaveAttribute('href', 'https://wa.me/923219848276');
  });

  test('renders copyright information', () => {
    renderWithRouter(<Footer />);
    
    const currentYear = new Date().getFullYear();
    const copyrightText = screen.getByText(`© ${currentYear} CyberCell Pakistan. All rights reserved.`);
    expect(copyrightText).toBeInTheDocument();
    
    const tagline = screen.getByText('Empowering Pakistan\'s digital safety');
    expect(tagline).toBeInTheDocument();
  });

  test('footer has proper styling classes', () => {
    renderWithRouter(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass('relative');
    expect(footer).toHaveClass('z-10');
    expect(footer).toHaveClass('bg-gray-950');
    expect(footer).toHaveClass('border-t');
    expect(footer).toHaveClass('border-cyan-500/20');
  });

  test('footer maintains proper structure with grid layout', () => {
    renderWithRouter(<Footer />);
    
    // Check if footer has proper grid structure
    const footerContent = document.querySelector('.max-w-7xl');
    expect(footerContent).toBeInTheDocument();
    
    const gridContainer = document.querySelector('.grid.grid-cols-1.sm\\:grid-cols-2.lg\\:grid-cols-4');
    expect(gridContainer).toBeInTheDocument();
  });

  test('footer has proper spacing and padding', () => {
    renderWithRouter(<Footer />);
    
    const footerContent = document.querySelector('.max-w-7xl');
    expect(footerContent).toHaveClass('py-12');
    expect(footerContent).toHaveClass('md:py-16');
  });

  test('footer links have proper hover states', () => {
    renderWithRouter(<Footer />);
    
    const securityToolsLink = screen.getByText('Security Tools').closest('a');
    expect(securityToolsLink).toHaveClass('hover:text-cyan-400');
  });

  test('footer maintains accessibility standards', () => {
    renderWithRouter(<Footer />);
    
    // Check if footer has proper semantic role
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
    
    // Check if all links have proper attributes
    const links = screen.getAllByRole('link');
    links.forEach(link => {
      expect(link).toHaveAttribute('href');
    });
  });

  test('footer has proper border styling', () => {
    renderWithRouter(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass('border-t');
    expect(footer).toHaveClass('border-cyan-500/20');
  });

  test('footer content is properly centered', () => {
    renderWithRouter(<Footer />);
    
    const footerContent = document.querySelector('.max-w-7xl');
    expect(footerContent).toHaveClass('mx-auto');
  });
});
