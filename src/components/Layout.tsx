import React from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import MatrixBackground from './MatrixBackground';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-x-hidden">
      <MatrixBackground />
      <Header />
      <main className="relative z-10">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}