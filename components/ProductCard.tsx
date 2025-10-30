
import React from 'react';
import type { Product } from '../types';
import { WhatsappIcon } from './icons/WhatsappIcon';

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const isEnquiry = product.price.toLowerCase().includes('enquire');
    const buttonText = product.status === 'in-stock' ? 'Order on WhatsApp' : 'Enquire Now';
    const contactNumber = '264817889170'; // Use one of the numbers from IG
    const message = `Hi ED Essentials, I'm interested in the ${product.name}.`;
    const whatsappUrl = `https://wa.me/${contactNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden group transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 text-left">
            <div className="relative h-64">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
                <h3 className="font-semibold text-lg text-brand-text mb-2 truncate">{product.name}</h3>
                <p className={`text-brand-accent font-bold mb-4 ${isEnquiry ? 'text-sm' : 'text-lg'}`}>{product.price}</p>
                <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center bg-brand-primary text-brand-text font-bold py-2 px-4 rounded-lg hover:bg-brand-accent hover:text-white transition-colors duration-300"
                >
                   <WhatsappIcon className="w-5 h-5 mr-2"/>
                   {buttonText}
                </a>
            </div>
        </div>
    );
};
