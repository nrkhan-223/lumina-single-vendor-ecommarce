import { Link } from 'react-router-dom';
import { Hero } from '../../components/Hero';
import { ProductCard } from '../../components/ProductCard';
import { useProductController } from '../../../controllers/customer/useProductController';
import { ArrowRight } from 'lucide-react';

export function Home() {
  const { getNewArrivals } = useProductController();
  const newArrivals = getNewArrivals();

  return (
    <>
      <Hero />
      
      {/* Category Showcase Section */}
      <section className="py-24 md:py-32 bg-white dark:bg-zinc-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[700px]">
            
            {/* Left Massive Card */}
            <Link to="/category/decor" className="group relative rounded-3xl w-full lg:w-1/2 h-[500px] lg:h-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden block">
              <img 
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop" 
                alt="Decor" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
              
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-start text-white/80">
                  <span className="text-[10px] font-black tracking-[0.3em] uppercase">01 // Objects</span>
                </div>
                <div>
                  <h3 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6 leading-none">Decor</h3>
                  <div className="flex items-center text-xs font-bold text-white tracking-[0.2em] uppercase overflow-hidden">
                    <span className="relative inline-block overflow-hidden">
                      <span className="block transition-transform duration-500 group-hover:-translate-y-full">Explore Collection</span>
                      <span className="absolute inset-0 block transition-transform duration-500 translate-y-full group-hover:translate-y-0">Explore Collection</span>
                    </span>
                    <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform duration-500" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Right Stacked Column */}
            <div className="flex flex-col w-full lg:w-1/2 gap-6 h-[800px] lg:h-full">
              
              <Link to="/category/kitchen" className="group relative rounded-3xl w-full h-1/2 bg-zinc-100 dark:bg-zinc-900 overflow-hidden block">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop" 
                  alt="Kitchen" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
                
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between items-start text-white/80">
                    <span className="text-[10px] font-black tracking-[0.3em] uppercase">02 // Culinary</span>
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4 leading-none">Kitchen</h3>
                    <div className="flex items-center text-[10px] font-bold text-white tracking-[0.2em] uppercase overflow-hidden">
                      <span className="relative inline-block overflow-hidden">
                        <span className="block transition-transform duration-500 group-hover:-translate-y-full">Explore Collection</span>
                        <span className="absolute inset-0 block transition-transform duration-500 translate-y-full group-hover:translate-y-0">Explore Collection</span>
                      </span>
                      <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </Link>

              <Link to="/category/living" className="group relative rounded-3xl w-full h-1/2 bg-zinc-100 dark:bg-zinc-900 overflow-hidden block">
                <img 
                  src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop" 
                  alt="Living" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
                
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between items-start text-white/80">
                    <span className="text-[10px] font-black tracking-[0.3em] uppercase">03 // Spaces</span>
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4 leading-none">Living</h3>
                    <div className="flex items-center text-[10px] font-bold text-white tracking-[0.2em] uppercase overflow-hidden">
                      <span className="relative inline-block overflow-hidden">
                        <span className="block transition-transform duration-500 group-hover:-translate-y-full">Explore Collection</span>
                        <span className="absolute inset-0 block transition-transform duration-500 translate-y-full group-hover:translate-y-0">Explore Collection</span>
                      </span>
                      <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className="bg-zinc-50 dark:bg-zinc-900 py-32 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
              <span className="block text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-6">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-8 leading-[1.1]">
                Intentionally <br/> Minimal
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 text-lg">
                We believe in the power of negative space. Our collections are curated with a strict focus on materiality, form, and absolute necessity. Every object serves a distinct purpose, elevating your daily rituals without overwhelming your environment.
              </p>
              <Link to="/category/all" className="inline-flex border-b-2 border-black dark:border-white pb-1 text-sm font-bold tracking-widest uppercase text-black dark:text-white hover:text-zinc-500 dark:hover:text-zinc-400 hover:border-zinc-500 dark:hover:border-zinc-400 transition-all">
                Read the Journal
              </Link>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="aspect-[4/5] rounded-3xl bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?q=80&w=1000&auto=format&fit=crop" 
                  alt="Editorial" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="hidden lg:block absolute -left-12 -bottom-12 w-64 h-64 rounded-3xl bg-zinc-100 dark:bg-zinc-800 border border-white dark:border-zinc-700 shadow-2xl p-4 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop" 
                  alt="Detail" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="block text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">Curated Selection</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white uppercase">
            New Arrivals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-24 flex justify-center">
          <Link 
            to="/category/all" 
            className="inline-block rounded-full bg-black dark:bg-white text-white dark:text-black px-10 py-5 text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-xl"
          >
            View Complete Collection
          </Link>
        </div>
      </section>
    </>
  );
}
