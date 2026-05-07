"use client";

import { useState, useEffect, useRef } from "react";
import { Megaphone, Plus, Trash2, Loader2, Image as ImageIcon, X } from "lucide-react";

interface Announcement {
  id: string;
  imageUrl?: string;
  date: string;
}

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await fetch('/api/announcements');
      const data = await res.json();
      if (data.announcements) setAnnouncements(data.announcements);
    } catch (error) {
      console.error("Failed to fetch announcements", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return alert("Please select an image");
    
    setSubmitting(true);
    const data = new FormData();
    data.append("image", selectedFile);
    // Add empty defaults for required fields in current structure
    data.append("title", "Announcement"); 
    data.append("content", "");
    data.append("date", new Date().toISOString().split('T')[0]);

    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        body: data,
      });

      const resData = await res.json();
      if (resData.announcement) {
        setAnnouncements([resData.announcement, ...announcements]);
        resetForm();
      }
    } catch (error) {
      console.error("Failed to add announcement", error);
      alert("Failed to add announcement");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsAdding(false);
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return;
    try {
      const res = await fetch(`/api/announcements?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setAnnouncements(announcements.filter(ann => ann.id !== id));
      }
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Megaphone className="text-primary-blue" />
            Announcement Popups
          </h1>
          <p className="text-slate-500 mt-1">Upload images to show as popup banners on the homepage.</p>
        </div>
        
        <button 
          onClick={() => isAdding ? resetForm() : setIsAdding(true)}
          className="flex items-center justify-center gap-2 bg-primary-blue hover:bg-primary-blue-light text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
        >
          {isAdding ? "Cancel" : <><Plus size={18} /> New Popup</>}
        </button>
      </div>

      {isAdding && (
        <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300 max-w-xl mx-auto">
          <h2 className="text-lg font-bold text-slate-900 mb-4 text-center">Upload Popup Image</h2>
          <form onSubmit={handleAddAnnouncement} className="space-y-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="relative aspect-[4/5] max-h-[400px] rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center cursor-pointer hover:border-primary-blue transition-colors group overflow-hidden mx-auto"
            >
              {previewUrl ? (
                <>
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-medium flex items-center gap-2">
                      <ImageIcon size={20} /> Change Image
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <Plus className="text-slate-400 group-hover:text-primary-blue" size={32} />
                  </div>
                  <p className="text-slate-500 font-medium">Click to select flyer/banner</p>
                  <p className="text-slate-400 text-xs mt-2 text-center px-6">The image will be shown as a popup to all visitors.</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            <button
              type="submit"
              disabled={submitting || !selectedFile}
              className="w-full flex items-center justify-center gap-2 bg-primary-green hover:bg-primary-green-light text-white py-4 rounded-2xl font-bold transition-all disabled:opacity-50 shadow-lg shadow-primary-green/20"
            >
              {submitting ? <Loader2 size={20} className="animate-spin" /> : "Publish Announcement"}
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary-blue animate-spin" />
        </div>
      ) : announcements.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
          <Megaphone className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No active popups. Upload one to show it on the homepage.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((ann) => (
            <div key={ann.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group relative flex flex-col">
              <div className="aspect-[4/5] bg-slate-50 relative">
                {ann.imageUrl && (
                  <img src={ann.imageUrl} alt="Announcement" className="w-full h-full object-contain" />
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center backdrop-blur-[2px]">
                  <button 
                    onClick={() => handleDelete(ann.id)}
                    className="bg-red-500 text-white p-4 rounded-full hover:bg-red-600 hover:scale-110 transition-all shadow-xl"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Posted on: {ann.date}</span>
                <span className="text-[10px] font-bold text-primary-blue bg-primary-blue/10 px-2 py-0.5 rounded-full uppercase">Active</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
