import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <div className="relative w-full h-[85vh] min-h-[600px] bg-zinc-900 overflow-hidden">
      <motion.img 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop" 
        alt="Modern interior" 
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60" />
      
      <div className="absolute inset-0 flex flex-col justify-end pb-24 md:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 mb-6 border border-white/30 text-xs font-bold tracking-[0.2em] uppercase text-white bg-black/20 backdrop-blur-md">
              The Fall Collection
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 uppercase leading-[0.9]"
          >
            Form &<br />Function
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="text-lg text-zinc-300 mb-10 max-w-lg leading-relaxed"
          >
            Discover architectural essentials designed for the modern minimalist aesthetic. Mindfully crafted objects for a serene home.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            <Link to="/category/all" className="inline-flex items-center justify-center rounded-full bg-white text-black px-10 py-5 text-sm font-bold tracking-widest uppercase hover:bg-zinc-200 transition-colors">
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
