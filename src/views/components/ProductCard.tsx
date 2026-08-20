import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../models/types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
   <Link to={`/product/${product.id}`} className="group flex flex-col">
  <div className="relative rounded-2xl aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 overflow-hidden mb-5">
    <img
      src={product.imageUrl}
      alt={product.name}
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
    />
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