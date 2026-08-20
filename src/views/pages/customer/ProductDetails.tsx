import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProductController } from '../../../controllers/customer/useProductController';
import { useCartController } from '../../../controllers/customer/useCartController';
import { ArrowLeft, Plus, Ruler, Sparkles, Truck, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SIZES = [
  { id: 'standard', name: 'Standard', multiplier: 1 },
  { id: 'large', name: 'Large', multiplier: 1.25 },
  { id: 'oversized', name: 'Oversized', multiplier: 1.5 }
];

const COLORS = [
  { id: 'black', name: 'Matte Black', class: 'bg-zinc-900', targetIndex: 0 },
  { id: 'concrete', name: 'Raw Concrete', class: 'bg-zinc-300', targetIndex: 1 },
  { id: 'stone', name: 'Warm Stone', class: 'bg-stone-500', targetIndex: 2 }
];

const ADDITIONAL_IMAGES = [
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop"
];

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { getProductById } = useProductController();
  const { addToCart } = useCartController();

  const product = getProductById(id!);

  const [activeImage, setActiveImage] = useState(0);
  const [activeColor, setActiveColor] = useState(COLORS[0]);
  const [activeSize, setActiveSize] = useState(SIZES[0]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setActiveColor(COLORS[0]);
      setActiveSize(SIZES[0]);
      setActiveImage(0);
    }
  }, [product?.id]);

  const scrollThumbnails = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 120;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 uppercase tracking-widest">Product not found</h2>
        <Link to="/category/all" className="text-xs font-bold tracking-widest uppercase text-zinc-500 hover:text-black dark:hover:text-white border-b border-black dark:border-white pb-1">
          Return to shop
        </Link>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 
    ? product.images 
    : [product.imageUrl, ...ADDITIONAL_IMAGES];
  const currentPrice = product.price * activeSize.multiplier;

  return (
    <div className="bg-white dark:bg-zinc-950 transition-colors duration-300 min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 md:pt-12 md:pb-32">
        
        {/* Back Navigation */}
        <Link 
          to={`/category/${product.category.toLowerCase()}`}
          className="group inline-flex items-center text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400 hover:text-black dark:hover:text-white mb-8 md:mb-12 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-3 transform group-hover:-translate-x-1 transition-transform" />
          Back to {product.category}
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          
          {/* Product Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4 lg:sticky lg:top-28">
            {/* Main Image */}
            <div className="relative rounded-3xl w-full aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 overflow-hidden group">
              <img 
                key={activeImage}
                src={images[activeImage]} 
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-opacity duration-300"
              />
            </div>
            
            {/* Thumbnails (Horizontal Bottom) */}
            <div className="relative group/gallery flex items-center">
              <button 
                onClick={() => scrollThumbnails('left')}
                className="absolute left-2 z-10 p-2 bg-white/90 dark:bg-black/90 backdrop-blur-md text-black dark:text-white rounded-full shadow-md opacity-0 group-hover/gallery:opacity-100 transition-opacity"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div 
                ref={scrollContainerRef}
                className="flex gap-4 w-full overflow-x-auto pb-2 pt-2 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative w-24 shrink-0 aspect-[4/5] snap-start rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-zinc-900 dark:border-white opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img 
                      src={img} 
                      alt={`Thumbnail ${idx}`} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </button>
                ))}
              </div>

              <button 
                onClick={() => scrollThumbnails('right')}
                className="absolute right-2 z-10 p-2 bg-white/90 dark:bg-black/90 backdrop-blur-md text-black dark:text-white rounded-full shadow-md opacity-0 group-hover/gallery:opacity-100 transition-opacity"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center lg:pt-8">
            <div className="mb-10">
              
              {/* Category Breadcrumbs */}
              <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.3em] uppercase text-zinc-400 mb-6">
                <Link to={`/category/${product.category}`} className="hover:text-black dark:hover:text-white transition-colors">
                  {product.category}
                </Link>
                <span>&mdash;</span>
                <Link to={`/category/${product.category}/${product.subCategory}`} className="hover:text-black dark:hover:text-white transition-colors">
                  {product.subCategory}
                </Link>
              </div>
              
              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase leading-[0.9] mb-8">
                {product.name}
              </h1>
              
              {/* Price */}
              <div className="flex items-center justify-between border-y border-zinc-200 dark:border-zinc-800 py-6 mb-8">
                <p className="text-2xl lg:text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
                  ${currentPrice.toFixed(2)}
                </p>
              </div>
              
              {/* Variants Selector */}
              <div className="space-y-8 mb-10">
                {/* Color */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Finish</span>
                    <span className="text-[10px] font-medium text-zinc-500">{activeColor.name}</span>
                  </div>
                  <div className="flex gap-4">
                    {COLORS.map((color) => (
                      <button 
                        key={color.id}
                        onClick={() => {
                          setActiveColor(color);
                          setActiveImage(color.targetIndex);
                        }}
                        className={`w-12 h-12 rounded-full ${color.class} flex items-center justify-center transition-all shadow-sm ring-2 ${activeColor.id === color.id ? 'ring-offset-2 ring-zinc-900 dark:ring-white dark:ring-offset-zinc-950' : 'ring-transparent hover:scale-110'}`}
                        title={color.name}
                      >
                        {activeColor.id === color.id && <Check className={`w-5 h-5 ${color.id === 'concrete' ? 'text-black' : 'text-white'}`} />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div>
                   <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Size</span>
                  </div>
                  <div className="flex gap-3">
                    {SIZES.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setActiveSize(size)}
                        className={`flex-1 py-4 px-2 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                          activeSize.id === size.id 
                            ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white' 
                            : 'bg-white text-zinc-600 border-zinc-200 hover:border-black dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 dark:hover:border-white'
                        } border`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Description */}
              <div className="prose prose-zinc dark:prose-invert">
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-base md:text-lg mb-10">
                  {product.description}
                </p>
              </div>
            </div>
            
            {/* Call to Action */}
            <div className="space-y-5 mb-16">
              <button 
                onClick={() => addToCart({
                  ...product,
                  price: currentPrice,
                  imageUrl: images[activeColor.targetIndex]
                }, activeSize.name, activeColor.name)}
                className="group rounded-2xl relative w-full bg-black dark:bg-white text-white dark:text-black px-8 py-5 text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase overflow-hidden transition-all shadow-xl hover:shadow-2xl flex justify-center items-center gap-3"
              >
                <span className="relative z-10 flex items-center gap-2 group-hover:text-black dark:group-hover:text-white transition-colors duration-500">
                  <Plus className="w-4 h-4" />
                  Add {activeColor.name} &mdash; ${currentPrice.toFixed(2)}
                </span>
                <div className="absolute inset-0 h-full w-full bg-zinc-100 dark:bg-zinc-900 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              </button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
                <Truck className="w-3 h-3" />
                Complimentary global shipping
              </div>
            </div>

            {/* Editorial Details */}
            <div className="border-t border-zinc-200 dark:border-zinc-800">
              <div className="py-6 border-b border-zinc-200 dark:border-zinc-800 flex items-start gap-4">
                <Ruler className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-2">Dimensions & Weight</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">H: 24cm &times; W: 12cm &mdash; 1.2kg. Perfectly proportioned for residential and commercial spaces.</p>
                </div>
              </div>
              <div className="py-6 border-b border-zinc-200 dark:border-zinc-800 flex items-start gap-4">
                <Sparkles className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-2">Material & Care</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">Crafted from raw, unsealed materials. Wipe clean with a damp cloth. Do not use abrasive cleaners.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
