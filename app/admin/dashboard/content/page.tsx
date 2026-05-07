"use client";

import { useState, useRef } from "react";
import { FileText, Save, Image as ImageIcon, Upload, Loader2, Check } from "lucide-react";

export default function ContentManagerPage() {
  const [uploading, setUploading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/settings/hero", {
          method: "POST",
          body: formData,
        });
        
        const data = await res.json();
        if (data.url) {
          setPreviewUrl(data.url);
          alert("Hero background updated successfully!");
        }
      } catch (error) {
        console.error("Upload failed", error);
        alert("Failed to update hero background");
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSaveContent = () => {
    setSaveStatus('saving');
    // Simulate saving text content
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FileText className="text-primary-blue" />
          Content Manager
        </h1>
        <p className="text-slate-500 mt-1">Manage text and visual content across your website.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Hero Background Manager */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <ImageIcon size={18} className="text-primary-blue" />
              Hero Background Image
            </h2>
          </div>
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-1/2 aspect-video bg-slate-100 rounded-xl overflow-hidden border border-slate-200 relative group">
                <img 
                  src={previewUrl || "/hero-bg.png"} 
                  alt="Hero Preview" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white text-sm font-medium">Current Background</p>
                </div>
              </div>
              
              <div className="w-full md:w-1/2 space-y-4">
                <h3 className="font-medium text-slate-900">Change Hero Image</h3>
                <p className="text-sm text-slate-500">
                  Upload a high-quality landscape image (recommended size: 1920x1080px). 
                  This will appear as the main background on your homepage.
                </p>
                
                <label className={`inline-flex items-center justify-center gap-2 bg-primary-blue hover:bg-primary-blue-light text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary-blue/20 cursor-pointer ${uploading ? 'opacity-70' : ''}`}>
                  {uploading ? <Loader2 size={20} className="animate-spin" /> : <Upload size={20} />}
                  {uploading ? "Uploading..." : "Upload New Background"}
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleHeroUpload}
                    disabled={uploading}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Text Content Manager */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50">
            <h2 className="font-semibold text-slate-800">Home Page Text</h2>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">School Tagline</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-blue outline-none text-slate-900 transition-all"
                defaultValue="Building Bright Futures Through Quality Education"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">About Section Text</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-blue outline-none text-slate-900 resize-none transition-all"
                defaultValue="SVB High School has been a cornerstone of quality education in Nagari for over two decades. Our commitment to academic excellence and holistic development ensures that every student is prepared for the challenges of tomorrow."
              />
            </div>
            <div className="flex justify-end pt-4">
              <button 
                onClick={handleSaveContent}
                className="flex items-center gap-2 bg-primary-green hover:bg-primary-green-light text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary-green/20"
              >
                {saveStatus === 'saving' ? <Loader2 size={18} className="animate-spin" /> : saveStatus === 'success' ? <Check size={18} /> : <Save size={18} />}
                {saveStatus === 'saving' ? "Saving..." : saveStatus === 'success' ? "Saved!" : "Save Text Changes"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
