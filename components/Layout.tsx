
import React from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background-dark text-slate-100">
      <Sidebar />
      <main className="flex-1 overflow-y-auto h-full relative custom-scrollbar flex flex-col">
        {children}
      </main>
    </div>
  );
};

export default Layout;
