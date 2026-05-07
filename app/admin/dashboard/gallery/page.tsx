"use client";

import { useState, useEffect } from "react";
import { Image as ImageIcon, Upload, Trash2, Loader2 } from "lucide-react";

interface GalleryImage {
  id: string;
  url: string;
}

export default function GalleryManagerPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      if (data.images) {
        setImages(data.images);
      }
    } catch (error) {
      console.error("Failed to fetch images", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/gallery", {
          method: "POST",
          body: formData,
        });
        
        const data = await res.json();
        if (data.image) {
          setImages([data.image, ...images]);
        }
      } catch (error) {
        console.error("Upload failed", error);
        alert("Failed to upload image");
      } finally {
        setUploading(false);
        e.target.value = '';
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    
    try {
      const res = await fetch(`/api/gallery?file=${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setImages(images.filter(img => img.id !== id));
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
            <ImageIcon className="text-primary-blue" />
            Gallery Manager
          </h1>
          <p className="text-slate-500 mt-1">Upload and manage school gallery images.</p>
        </div>
        
        <label className={`flex items-center justify-center gap-2 bg-primary-green hover:bg-primary-green-light text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-primary-green/20 ${uploading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}>
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
          {uploading ? "Uploading..." : "Upload Image"}
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary-blue animate-spin" />
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
          <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No images in gallery. Upload one to get started!</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {images.map((img) => (
            <div key={img.id} className="break-inside-avoid">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group relative">
                <img src={img.url} alt="Gallery image" className="w-full h-auto object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center backdrop-blur-[2px]">
                  <button 
                    onClick={() => handleDelete(img.id)}
                    className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 hover:scale-110 transition-all shadow-xl"
                    title="Delete image"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
