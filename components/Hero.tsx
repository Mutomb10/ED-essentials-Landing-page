import React from 'react';

export const Hero: React.FC = () => {
    return (
        <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616396695280-b2f5a4a5b6a3?q=80&w=1800&auto=format&fit=crop')" }}>
            <div className="absolute inset-0 bg-brand-text/50"></div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 leading-tight shadow-lg">
                    Elevate Your Everyday Essentials
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mb-8 shadow-sm">
                    Discover premium drinkware, stylish accessories, and more to complement your lifestyle.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <a href="#in-stock" className="bg-brand-primary text-brand-text font-bold py-3 px-8 rounded-lg text-lg hover:bg-brand-accent hover:text-white transition-all transform hover:scale-105 shadow-xl">
                        Shop In-Stock
                    </a>
                    <a href="#on-order" className="bg-transparent border-2 border-brand-secondary text-brand-secondary font-bold py-3 px-8 rounded-lg text-lg hover:bg-brand-secondary hover:text-brand-text transition-all transform hover:scale-105 shadow-xl">
                        Custom Orders
                    </a>
                </div>
            </div>
        </section>
    );
};