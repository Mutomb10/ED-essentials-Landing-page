
import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '../types';

interface ProductSectionProps {
    id: string;
    title: string;
    description: string;
    products: Product[];
}

export const ProductSection: React.FC<ProductSectionProps> = ({ id, title, description, products }) => {
    return (
        <section id={id} className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-text mb-4">{title}</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">{description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};
