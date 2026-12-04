import React, { useState } from 'react';
import { X } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import heroImg from '../assets/project-gallery-10.webp';
import { galleryImages } from '../data/galleryImages';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="page-gallery bg-brand-dark min-h-screen">
      <HeroBanner
        title="Project & Equipment Gallery"
        subtitle="Visual proof of our technical capability and execution."
        imageSrc={heroImg}
      />

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImage(item)}
                className="group relative aspect-[4/5] w-full bg-brand-card border border-white/10 overflow-hidden hover:border-brand-blue/60 transition-all duration-500 shadow-lg text-left cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-black border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-brand-blue hover:text-brand-dark flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full max-h-[85vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
