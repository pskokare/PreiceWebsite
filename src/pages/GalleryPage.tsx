import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Filter, Grid, List, Camera, Heart, Share2, Download } from 'lucide-react'

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const categories = [
    { id: 'all', name: 'All Images' },
    { id: 'products', name: 'Products' },
    { id: 'facilities', name: 'Facilities' },
    { id: 'machinery', name: 'Machinery' },
    { id: 'team', name: 'Team & Events' }
  ]

  const galleryImages = [
    { id: 1, src: '/images/productgallary1.png', category: 'products', title: 'PreciseCutting Tools' },
    { id: 2, src: '/images/productgallary2.jpg', category: 'products', title: 'Industrial Drill Set' },
    { id: 3, src: '/images/productgallary3.png', category: 'products', title: 'Digital Measuring Instruments' },
    { id: 4, src: '/images/productgallary4.jpg', category: 'products', title: 'Metal Shear Machine' },
    { id: 5, src: '/images/productgallary5.jpg', category: 'products', title: 'End Mill Collection' },
    { id: 6, src: '/images/productgallary6.jpg', category: 'products', title: 'Laser Level System' },
    { id: 7, src: '/images/productgallary7.jpg', category: 'products', title: 'Press Brake Tooling' },
    { id: 8, src: '/images/productgallary8.jpg', category: 'products', title: 'Tap and Die Set' },
    { id: 9, src: '/images/productgallary9.jpg', category: 'machinery', title: 'CNC Machining Center' },
    { id: 10, src: '/images/productgallary10.jpg', category: 'machinery', title: '5-Axis CNC Machine' },
    { id: 11, src: '/images/productgallary11.jpg', category: 'machinery', title: 'PreciseGrinder' },
    { id: 12, src: '/images/productgallary12.jpg', category: 'machinery', title: 'Quality Control Equipment' },
    { id: 13, src: '/images/productgallary13.jpg', category: 'facilities', title: 'Production Floor' },
    { id: 14, src: '/images/productgallary14.jpg', category: 'facilities', title: 'Assembly Workshop' },
    { id: 15, src: '/images/productgallary15.jpg', category: 'facilities', title: 'Quality Testing Lab' },
    { id: 16, src: '/images/productgallary16.jpg', category: 'facilities', title: 'Material Storage' },
    { id: 17, src: '/images/productgallary17.jpg', category: 'facilities', title: 'Packaging Department' },
    { id: 18, src: '/images/productgallary18.jpg', category: 'facilities', title: 'Research & Development' },
    { id: 19, src: '/images/productgallary19.jpg', category: 'team', title: 'Engineering Team' },
    { id: 20, src: '/images/productgallary20.jpg', category: 'team', title: 'Quality Inspection Team' },
    { id: 21, src: '/images/productgallary21.jpg', category: 'team', title: 'Production Staff' },
    { id: 22, src: '/images/productgallary22.jpg', category: 'team', title: 'Management Team' },
    { id: 23, src: '/images/productgallary23.jpg', category: 'machinery', title: 'Automated Production Line' },
    { id: 24, src: '/images/productgallary24.jpg', category: 'machinery', title: 'Robotic Manufacturing' },
    { id: 25, src: '/images/productgallary25.jpg', category: 'products', title: 'Custom Tool Solutions' },
    { id: 26, src: '/images/productgallary26.jpg', category: 'products', title: 'PreciseComponents' },
    { id: 27, src: '/images/productgallary27.jpg', category: 'facilities', title: 'Shipping Department' },
    { id: 28, src: '/images/productgallary28.jpg', category: 'facilities', title: 'Client Meeting Room' },
    { id: 29, src: '/images/productgallary29.jpg', category: 'team', title: 'Training Session' }
  ]

  const filteredImages = galleryImages.filter(image =>
    selectedCategory === 'all' || image.category === selectedCategory
  )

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
                <span className="text-white">OUR GALLARY</span>
                {/* <div className="mt-2">
                  <div className="h-1 bg-red-600 w-24 mx-auto"></div>
                  <div className="h-0.5 bg-red-400 w-16 mx-auto mt-0.5"></div>
                </div> */}
              </h3>
            </div>
            {/* <p className="text-lg md:text-xl text-white-600 max-w-3xl mx-auto mb-8">
              Explore our state-of-the-art facilities, Preciseproducts,
              and the dedicated team behind our manufacturing excellence.
            </p> */}
            <div className="flex items-center justify-center gap-4 text-sm text-white-500">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-white-600 rounded-full"></div>
                {galleryImages.length} Images
              </span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-greenite-600 rounded-full"></div>
                {categories.length - 1} Categories
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="py-8 px-4 bg-white/80 backdrop-blur-sm sticky top-16 z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium ${selectedCategory === category.id
                      ? 'bg-gradient-to-r from-gray-700 to-gray-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:shadow-md'
                    }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-lg transition-all duration-300 ${viewMode === 'grid'
                    ? 'bg-gradient-to-r from-gray-700 to-gray-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:shadow-md'
                  }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-lg transition-all duration-300 ${viewMode === 'list'
                    ? 'bg-gradient-to-r from-gray-700 to-gray-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:shadow-md'
                  }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid/List */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {filteredImages.map((image, index) => (
                <GalleryImage
                  key={image.id}
                  image={image}
                  index={index}
                  onClick={() => setSelectedImage(image.id)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredImages.map((image, index) => (
                <GalleryListItem
                  key={image.id}
                  image={image}
                  index={index}
                  onClick={() => setSelectedImage(image.id)}
                />
              ))}
            </div>
          )}

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-6xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-modern-accent transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={galleryImages.find(img => img.id === selectedImage)?.src}
                alt={galleryImages.find(img => img.id === selectedImage)?.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <h3 className="text-xl font-bold text-white">
                  {galleryImages.find(img => img.id === selectedImage)?.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const GalleryImage = ({ image, index, onClick }: {
  image: any;
  index: number;
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onClick={onClick}
      className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <img
        src={image.src}
        alt={image.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
            <Heart className="w-4 h-4" />
          </button>
          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-base mb-1">{image.title}</h3>
          <p className="text-gray-500 text-sm capitalize flex items-center gap-1">
            <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
            {image.category}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

const GalleryListItem = ({ image, index, onClick }: {
  image: any;
  index: number;
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ x: 8 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onClick={onClick}
      className="bg-white rounded-xl p-6 flex gap-6 items-center cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
    >
      <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{image.title}</h3>
        <p className="text-blue-600 text-sm capitalize mb-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
          {image.category}
        </p>
        <p className="text-gray-500 text-sm mb-4">Click to view full image with details</p>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100 transition-colors">
            <Heart className="w-4 h-4" />
            Save
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-sm hover:bg-gray-100 transition-colors">
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
      </div>
      <div className="text-blue-600">
        <Search className="w-8 h-8" />
      </div>
    </motion.div>
  )
}

export default GalleryPage