"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";
import Image from "next/image";

interface GalleryImage {
  id: string;
  url: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery');
        const data = await res.json();
        if (data.images && data.images.length > 0) {
          setImages(data.images);
        } else {
          setImages([]);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-primary-blue uppercase mb-3"
          >
            Memories
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900"
          >
            School Gallery
          </motion.h3>
          <div className="w-24 h-1.5 bg-primary-blue mx-auto mt-6 rounded-full" />
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-blue"></div>
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-32 bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <h4 className="text-2xl font-bold text-slate-700">Gallery Coming Soon</h4>
            <p className="text-slate-500 mt-2">We are currently updating our school gallery. Check back soon!</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 gap-8 space-y-8">
            {images.map((image, idx) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="break-inside-avoid"
                onClick={() => setSelectedImage(image.url)}
              >
                <div className="relative group rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 border border-slate-100 cursor-zoom-in bg-slate-100">
                  <Image 
                    src={image.url} 
                    alt="School Gallery Image"
                    width={800}
                    height={600}
                    quality={100}
                    priority={idx < 4}
                    className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105 contrast-[1.02] saturate-[1.02]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Premium Overlay */}
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-all duration-500 flex items-center justify-center">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 size={24} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all border border-white/10 backdrop-blur-md"
            >
              <X size={28} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-full max-h-full flex items-center justify-center"
            >
              <Image 
                src={selectedImage} 
                alt="Gallery Full View" 
                width={1920}
                height={1080}
                quality={100}
                className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
                unoptimized // Use unoptimized for lightbox to ensure the raw original quality
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
