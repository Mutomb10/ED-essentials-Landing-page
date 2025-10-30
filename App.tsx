import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { Product } from './types';

const inStockProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Stanley Cup',
    price: 'N$ 450.00',
    imageUrl: 'https://images.unsplash.com/photo-1621272036001-2a9a41b3c9a4?q=80&w=800&auto=format&fit=crop',
    status: 'in-stock',
  },
  {
    id: '2',
    name: 'Pastel Tumbler with Straw',
    price: 'N$ 320.00',
    imageUrl: 'https://images.unsplash.com/photo-1588253245084-5c9a75678b87?q=80&w=800&auto=format&fit=crop',
    status: 'in-stock',
  },
  {
    id: '3',
    name: 'Floral Cup Accessories Pack',
    price: 'N$ 220.00',
    imageUrl: 'https://images.unsplash.com/photo-1680513017999-98002a285d1e?q=80&w=800&auto=format&fit=crop',
    status: 'in-stock',
  },
  {
    id: '4',
    name: 'Minimalist Travel Mug',
    price: 'N$ 280.00',
    imageUrl: 'https://images.unsplash.com/photo-1554162438-e489379635b7?q=80&w=800&auto=format&fit=crop',
    status: 'in-stock',
  },
];

const onOrderProducts: Product[] = [
  {
    id: '5',
    name: 'Personalized Engraved Flask',
    price: 'N$ 550.00',
    imageUrl: 'https://images.unsplash.com/photo-1619212594633-3b6038a83a0f?q=80&w=800&auto=format&fit=crop',
    status: 'on-order',
  },
  {
    id: '6',
    name: 'Custom Color Drink Cooler',
    price: 'N$ 380.00',
    imageUrl: 'https://images.unsplash.com/photo-1626291129999-5f288a59858f?q=80&w=800&auto=format&fit=crop',
    status: 'on-order',
  },
  {
    id: '7',
    name: 'Branded Corporate Mugs (Set of 20)',
    price: 'Enquire for Price',
    imageUrl: 'https://images.unsplash.com/photo-1510251197368-8b36a11703e3?q=80&w=800&auto=format&fit=crop',
    status: 'on-order',
  },
  {
    id: '8',
    name: 'Limited Edition Artist Tumbler',
    price: 'N$ 600.00',
    imageUrl: 'https://images.unsplash.com/photo-1634723468539-4ac8b8356a3e?q=80&w=800&auto=format&fit=crop',
    status: 'on-order',
  },
];

const App: React.FC = () => {
  return (
    <div className="bg-brand-bg text-brand-text font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <ProductSection 
          id="in-stock"
          title="In Stock & Ready to Ship" 
          description="Browse our collection of curated drinkware and accessories, available for immediate delivery."
          products={inStockProducts} 
        />
        <ProductSection 
          id="on-order"
          title="Available on Order" 
          description="Looking for something unique? These items can be personalized or sourced specially for you."
          products={onOrderProducts} 
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;