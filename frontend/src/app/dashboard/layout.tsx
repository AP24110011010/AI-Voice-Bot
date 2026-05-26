"use client";

import { useSidebar } from "@/hooks/use-sidebar";
import MobileOverlay from "@/components/layout/MobileOverlay";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Navbar from "@/components/layout/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { collapsed, toggleCollapsed, mobileOpen, toggleMobile, closeMobile } = useSidebar();

  return (
    <div className="min-h-screen bg-background relative">
      {/* Ambient glow */}
      <div className="bg-ambient" />

      {/* Mobile overlay */}
      <MobileOverlay open={mobileOpen} onClose={closeMobile} />

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 z-40 h-screen
          transition-transform duration-300 md:translate-x-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <Sidebar
          collapsed={collapsed}
          onToggle={toggleCollapsed}
        />
      </div>

      {/* Navbar */}
      <Navbar
        sidebarCollapsed={collapsed}
        onMobileMenuToggle={toggleMobile}
      />

      {/* Main content frame */}
      <main
        className={`
          relative z-10 pt-14
          transition-all duration-300
          ${collapsed ? "md:ml-16" : "md:ml-[248px]"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
