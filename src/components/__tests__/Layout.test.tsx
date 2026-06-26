import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from '../Layout';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    main: ({ children, ...props }: any) => <main {...props}>{children}</main>,
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

// Mock child components
jest.mock('../Header', () => () => <div data-testid="header">Header</div>);
jest.mock('../Footer', () => () => <div data-testid="footer">Footer</div>);
jest.mock('../WhatsAppFloat', () => () => <div data-testid="whatsapp-float">WhatsApp Float</div>);
jest.mock('../MatrixBackground', () => () => <div data-testid="matrix-background">Matrix Background</div>);

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Layout Component', () => {
  test('renders all main components', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
    expect(screen.getByTestId('whatsapp-float')).toBeInTheDocument();
    expect(screen.getByTestId('matrix-background')).toBeInTheDocument();
  });

  test('renders children content in main element', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('main element has proper styling classes', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const mainElement = screen.getByRole('main');
    expect(mainElement).toHaveClass('pt-16');
    expect(mainElement).toHaveClass('md:pt-20');
    expect(mainElement).toHaveClass('lg:pt-24');
    expect(mainElement).toHaveClass('pb-8');
  });

  test('container has proper styling', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const container = document.querySelector('.container-pro');
    expect(container).toBeInTheDocument();
  });

  test('layout has proper background and positioning', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const layoutContainer = document.querySelector('.min-h-screen');
    expect(layoutContainer).toHaveClass('bg-dark-bg');
    expect(layoutContainer).toHaveClass('relative');
    expect(layoutContainer).toHaveClass('overflow-x-hidden');
  });
});
