import { ReactNode } from "react";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-white text-body font-sans selection:bg-brand-soft selection:text-ink relative overflow-x-hidden">
      {/* Navigation bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 min-h-screen">
        {children}
      </main>
    </div>
  );
};

export default Layout;
