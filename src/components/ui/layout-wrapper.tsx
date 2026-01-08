import { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

interface LayoutWrapperProps {
  children: ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
}

export const LayoutWrapper = ({ 
  children, 
  showHeader = true, 
  showFooter = true 
}: LayoutWrapperProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      {showHeader && <Header />}
      <main className="flex-1">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};