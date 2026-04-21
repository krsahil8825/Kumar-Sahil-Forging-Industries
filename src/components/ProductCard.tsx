import { Product } from '../data/products';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white border border-outline-variant group hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      <div className="aspect-video overflow-hidden bg-surface-container relative">
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 font-label text-[10px] uppercase font-bold tracking-widest text-primary border border-outline-variant">
          {product.code}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-primary mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-on-surface-variant text-sm mb-6 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-auto pt-6 border-t border-outline-variant flex items-center justify-between">
          <span className="font-label text-xs uppercase font-bold text-primary tracking-wide">{product.stock}</span>
          <button className="bg-primary text-on-primary px-4 py-2 font-label text-[10px] sm:text-xs uppercase font-bold tracking-widest active:scale-95 transition-transform">
            Request Quote
          </button>
        </div>
      </div>
    </motion.div>
  );
}
