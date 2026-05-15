'use client';
import './globals.css';
import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Sidebar from '@/components/sidebar';
import Header from '@/components/header';

const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') { setDark(true); document.documentElement.classList.add('dark'); }
  }, []);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', !dark ? 'dark' : 'light');
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryClientProvider client={queryClient}>
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} onThemeToggle={toggleTheme} dark={dark} />
          <main className="ml-0 md:ml-[260px] mt-14 p-6 min-h-[calc(100vh-56px)]">
            {children}
          </main>
        </QueryClientProvider>
      </body>
    </html>
  );
}