import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Filter, Grid, List, Camera, Heart, Share2, Download, ArrowRight } from 'lucide-react'

const GalleryImage = ({ image, index, onClick }: {
  image: any;
  index: number;
  onClick: () => void;
}) => {
  const direction = index % 2 === 0 ? -100 : 100;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: direction }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ 
        duration: 0.7,
        ease: "easeOut",
        delay: 0.1 * (index % 5)
      }}
      className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
      onClick={onClick}
    >
      <div className="relative w-full h-80 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={image.src}
            alt={image.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="text-center text-white mb-4">
            <h3 className="text-xl font-bold px-4 drop-shadow-md">{image.title}</h3>
          </div>
          <div className="text-center text-white px-4">
            <p className="text-sm leading-relaxed drop-shadow-md">
              {image.description}
            </p>
          </div>
          <div className="mt-4">
            <span className="inline-block bg-white/30 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
              {image.category.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GalleryListItem = ({ image, index, onClick }: {
  image: any;
  index: number;
  onClick: () => void;
}) => {
  const direction = index % 2 === 0 ? -50 : 50;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: direction }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 5 }}
      transition={{ 
        duration: 0.6,
        ease: "easeOut",
        delay: 0.1 * (index % 3)
      }}
      className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-gray-900 truncate">{image.title}</h3>
        <p className="text-sm text-gray-500 truncate">{image.description}</p>
        <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
          {image.category}
        </span>
      </div>
    </motion.div>
  );
};

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    { 
      id: 1, 
      src: '/images/productgallary1.png', 
      category: 'products', 
      title: 'Shell Mould 2 Wheeler Cylinder Block',
      description: 'Precision Engineered Patterns for high-quality cylinder blocks with dimensional accuracy.'
    },
    { 
      id: 3, 
      src: '/images/productgallary3.png', 
      category: 'products', 
      title: 'SLEEVE CYLINDER PATTERN FOR TWO WHEELER BLOCK',
      description: 'Custom patterns designed for sleeve cylinder manufacturing.'
    },
    { 
      id: 5, 
      src: '/images/productgallary5.jpg', 
      category: 'products', 
      title: 'Shell Mould 2 Wheeler Cylinder Block',
      description: 'Advanced shell moulding techniques for automotive components.'
    },
    { 
      id: 7, 
      src: '/images/productgallary6.jpg', 
      category: 'products', 
      title: 'WATER INLET COMPONENT GDC DIE',
      description: 'Precision dies for water inlet components with complex geometries.'
    },
    { 
      id: 8, 
      src: '/images/productgallary8.jpg', 
      category: 'products', 
      title: 'WATER OUTLET COMPONENT GDC DIE',
      description: 'High-precision dies for water outlet systems.'
    },
    { 
      id: 10, 
      src: '/images/productgallary10.jpg', 
      category: 'machinery', 
      title: '3 CYL ROCKER COVER GDC DIE',
      description: 'Specialized dies for rocker cover manufacturing.'
    },
    { 
      id: 11, 
      src: '/images/productgallary11.jpg', 
      category: 'machinery', 
      title: 'Hand mould dies',
      description: 'Traditional hand moulding dies for custom applications.'
    },
    { 
      id: 12, 
      src: '/images/productgallary12.jpg', 
      category: 'machinery', 
      title: 'GDC Dies',
      description: 'High Precision Tooling Solutions for complex casting operations.'
    },
    { 
      id: 13, 
      src: '/images/productgallary13.jpg', 
      category: 'facilities', 
      title: 'Shell Core-box 24 X 36 HPA',
      description: 'Advanced Core Shooting Technology for large-scale casting operations.'
    },
    { 
      id: 14, 
      src: '/images/productgallary14.jpg', 
      category: 'facilities', 
      title: 'Shell Core-box 24X36 HPA',
      description: 'High-pressure shooting system for consistent core production.'
    },
    { 
      id: 17, 
      src: '/images/productgallary19.jpg', 
      category: 'facilities', 
      title: 'Shell Core-box 24X24 HPA',
      description: 'Compact HPA system for medium-scale core production.'
    },
    { 
      id: 21, 
      src: '/images/productgallary21.jpg', 
      category: 'team', 
      title: 'STCK MOULD SHELL CORE BOX',
      description: 'Stack mould systems for high-volume production.'
    },
    { 
      id: 25, 
      src: '/images/productgallary25.jpg', 
      category: 'products', 
      title: 'ARPHA LINE Patterns',
      description: 'Precision patterns for automotive line production.'
    },
    { 
      id: 26, 
      src: '/images/productgallary23.jpg', 
      category: 'products', 
      title: 'ARPHA LINE Patterns',
      description: 'Custom pattern solutions for complex geometries.'
    },
    { 
      id: 27, 
      src: '/images/productgallary27.jpg', 
      category: 'facilities', 
      title: 'ARPHA LINE Patterns',
      description: 'State-of-the-art pattern making facilities.'
    },
    { 
      id: 28, 
      src: '/images/productgallary28.jpg', 
      category: 'facilities', 
      title: 'ARPHA LINE Patterns',
      description: 'Advanced pattern technology for precision casting.'
    },
    { 
      id: 29, 
      src: '/images/productgallary29.jpg', 
      category: 'team', 
      title: 'Hand Mould Dies',
      description: 'Expert craftsmanship in traditional die making.'
    }
  ]

  return (
    <div className="pt-0 min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-28 md:pb-28 px-4 relative -mt-20 overflow-hidden min-h-[40vh] md:h-[45vh] lg:h-[55vh]">
        {/* Background Image with Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/images/DIESMAKING.jpg"
              alt="Gallery Background"
              className="w-full h-full object-cover scale-105 blur-sm"
            />
          </div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/70"></div>
          {/* Enhanced Side Shadows */}
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/95 via-black/70 to-transparent"></div>
          <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black/95 via-black/70 to-transparent"></div>
          {/* Additional edge shadows for depth */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/80 to-transparent"></div>
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/80 to-transparent"></div>
          {/* Vignette Effect */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="mb-8">
              <h3 className="text-5xl font-light font-bold text-white mt-10">
                <span className="text-white">OUR GALLERY</span>
              </h3>
            </div>
            <div className="flex items-center justify-center gap-4 text-sm text-white-500">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-white-600 rounded-full"></div>
                {galleryImages.length} Images
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          {/* Gallery Content */}
          <AnimatePresence>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {galleryImages.map((image, index) => (
                <GalleryImage
                  key={image.id}
                  image={image}
                  index={index}
                  onClick={() => setSelectedImage(image.id)}
                />
              ))}
            </div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative w-full max-w-md mx-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
                className="absolute -top-10 right-0 z-10"
                aria-label="Close"
              >
                <div className="bg-red-600 hover:bg-red-700 rounded-full p-1.5">
                  <X size={20} className="text-white" />
                </div>
              </button>
              <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
                <div className="relative pt-[75%] bg-gray-100">
                  <img
                    src={galleryImages.find(img => img.id === selectedImage)?.src}
                    alt=""
                    className="absolute inset-0 w-full h-full object-contain p-3"
                  />
                </div>
                <div className="p-4 bg-white border-t border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {galleryImages.find(img => img.id === selectedImage)?.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                    {galleryImages.find(img => img.id === selectedImage)?.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;