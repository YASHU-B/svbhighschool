"use client";

import { useEffect, useState } from "react";
import { Users, Megaphone, Image as ImageIcon, ArrowRight, LayoutDashboard, FileText } from "lucide-react";
import Link from "next/link";

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    admissions: 0,
    announcements: 0,
    gallery: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [admRes, annRes, galRes] = await Promise.all([
          fetch('/api/admissions'),
          fetch('/api/announcements'),
          fetch('/api/gallery')
        ]);
        
        const [admData, annData, galData] = await Promise.all([
          admRes.json(),
          annRes.json(),
          galRes.json()
        ]);

        setStats({
          admissions: admData.admissions?.length || 0,
          announcements: annData.announcements?.length || 0,
          gallery: galData.images?.length || 0,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const quickActions = [
    { 
      title: "Admissions", 
      count: stats.admissions, 
      label: "Applications", 
      icon: <Users className="text-blue-500" />, 
      href: "/admin/dashboard/admissions",
      color: "bg-blue-50"
    },
    { 
      title: "Announcements", 
      count: stats.announcements, 
      label: "Active Popups", 
      icon: <Megaphone className="text-purple-500" />, 
      href: "/admin/dashboard/announcements",
      color: "bg-purple-50"
    },
    { 
      title: "Gallery", 
      count: stats.gallery, 
      label: "Images", 
      icon: <ImageIcon className="text-emerald-500" />, 
      href: "/admin/dashboard/gallery",
      color: "bg-emerald-50"
    },
    { 
      title: "Content", 
      count: "Site", 
      label: "Settings", 
      icon: <FileText className="text-amber-500" />, 
      href: "/admin/dashboard/content",
      color: "bg-amber-50"
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <LayoutDashboard className="text-primary-blue" />
          Welcome, Administrator
        </h1>
        <p className="text-slate-500 text-lg">Manage your school website's dynamic content from one place.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, idx) => (
          <Link 
            key={idx} 
            href={action.href}
            className="group bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start"
          >
            <div className={`p-4 ${action.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-500`}>
              {action.icon}
            </div>
            <p className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-wider">{action.title}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-slate-900">
                {loading ? "..." : action.count}
              </h3>
              <span className="text-slate-400 text-sm font-medium">{action.label}</span>
            </div>
            <div className="mt-6 flex items-center text-primary-blue font-bold text-sm group-hover:gap-2 transition-all">
              Manage Now <ArrowRight size={16} className="ml-1" />
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-gradient-to-br from-primary-blue to-blue-700 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-blue-200">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold mb-4">Quick Tips</h2>
          <ul className="space-y-4 text-blue-50">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">1</div>
              <p>Upload new gallery images to show the latest school events to visitors.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">2</div>
              <p>Change the Hero background in **Content Manager** to refresh the website look.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">3</div>
              <p>Check the **Admissions** tab daily to respond to new student inquiries.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
