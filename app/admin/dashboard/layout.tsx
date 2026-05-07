"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Image as ImageIcon, 
  Settings, 
  LogOut,
  Menu,
  X,
  Megaphone
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push("/admin/login");
    } catch (error) {
      console.error("Logout failed", error);
      // Fallback redirect
      router.push("/admin/login");
    }
  };

  const navItems = [
    { name: "Overview", href: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Admissions", href: "/admin/dashboard/admissions", icon: <Users size={20} /> },
    { name: "Announcements", href: "/admin/dashboard/announcements", icon: <Megaphone size={20} /> },
    { name: "Content Manager", href: "/admin/dashboard/content", icon: <FileText size={20} /> },
    { name: "Gallery", href: "/admin/dashboard/gallery", icon: <ImageIcon size={20} /> },
    { name: "Settings", href: "/admin/dashboard/settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="h-16 flex items-center justify-between px-6 bg-slate-950">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="SVB Logo" className="h-8 w-8 object-contain rounded-full bg-white p-0.5 shadow-md" />
            <span className="text-white font-bold text-xl">SVB Admin</span>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? "bg-primary-blue text-white" 
                    : "hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 w-full text-left rounded-lg text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 sm:px-6 lg:px-8 justify-between lg:justify-end">
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-900"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-primary-blue text-white flex items-center justify-center font-bold">
              A
            </div>
            <span className="text-sm font-medium text-slate-700 hidden sm:block">Admin User</span>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
