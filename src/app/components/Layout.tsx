import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { QuickAccessMenu } from './QuickAccessMenu';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background overflow-x-clip">
      <Header />
      <main className="flex-1 flex flex-col pb-24 pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
      <QuickAccessMenu />
    </div>
  );
}
