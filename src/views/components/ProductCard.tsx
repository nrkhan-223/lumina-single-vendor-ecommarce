import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../models/types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="group flex flex-col block">
      <div className="relative rounded-2xl aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 overflow-hidden mb-5">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
      </div>
      
      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1.5 gap-4">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
            {product.name}
          </h3>
          <p className="text-sm font-bold text-zinc-900 dark:text-white shrink-0">
            ${product.price.toFixed(2)}
          </p>
        </div>
        <p className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400">
          {product.category} &mdash; {product.subCategory}
        </p>
      </div>
    </Link>
  );
}
