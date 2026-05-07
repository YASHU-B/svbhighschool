"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Announcement {
  id: string;
  title?: string;
  content?: string;
  date?: string;
  imageUrl?: string;
  image_url?: string;
}

export default function AnnouncementModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [latestAnnouncement, setLatestAnnouncement] = useState<Announcement | null>(null);

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem("hasSeenAnnouncement");
    
    const fetchLatest = async () => {
      try {
        const res = await fetch('/api/announcements');
        const data = await res.json();
        if (data.announcements && data.announcements.length > 0) {
          const latest = data.announcements[0];
          // Only show if there is an image, as requested "just image and close symbol"
          if (latest.image_url || latest.imageUrl) {
            setLatestAnnouncement(latest);
            if (!hasSeenModal) {
              setTimeout(() => setIsOpen(true), 1500);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching latest announcement:", error);
      }
    };

    fetchLatest();
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("hasSeenAnnouncement", "true");
  };

  if (!latestAnnouncement || (!latestAnnouncement.image_url && !latestAnnouncement.imageUrl)) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-transparent rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Close Button - Positioned outside the image for better visibility if needed, or overlayed */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all backdrop-blur-md border border-white/20 group"
              aria-label="Close"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Image Only */}
            <div className="relative aspect-auto max-h-[85vh] flex items-center justify-center">
              <img 
                src={latestAnnouncement.image_url || latestAnnouncement.imageUrl} 
                alt="Announcement" 
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
