import { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    // Generate an array of 20 image paths based on the prompt instructions
    const images = Array.from({ length: 20 }, (_, i) => `/images/gallery${i + 1}.jpeg`);

    const openLightbox = (imgSrc) => {
        setSelectedImage(imgSrc);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    return (
        <div className="w-full bg-section min-h-screen">
            {/* Banner */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center fade-in">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <img src="/images/gallery7.jpeg" alt="Gallery Banner" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider relative inline-block text-white">
                        Our Gallery
                        <div className="absolute w-1/2 h-1 bg-accent bottom-[-10px] left-0"></div>
                    </h1>
                    <p className="mt-6 text-gray-200 max-w-2xl font-light tracking-wide text-lg">
                        A glimpse into the luxury, style, and transformative experiences at Black Head Unisex Salon.
                    </p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 fade-in">
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="relative overflow-hidden group cursor-pointer aspect-square bg-gray-200"
                            onClick={() => openLightbox(src)}
                        >
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                // Adding an error handler just in case some images 1-20 don't exist yet
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/images/gallery1.jpeg'; // fallback to gallery1
                                }}
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-serif tracking-widest uppercase border border-white px-4 py-2">View</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300"
                    onClick={closeLightbox}
                >
                    <button
                        className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
                        onClick={closeLightbox}
                    >
                        <X size={36} />
                    </button>

                    <img
                        src={selectedImage}
                        alt="Enlarged gallery view"
                        className="max-w-full max-h-full object-contain shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
};

export default Gallery;
