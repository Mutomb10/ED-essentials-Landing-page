
import React from 'react';
import { InstagramIcon } from './icons/InstagramIcon';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-text text-brand-secondary">
            <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm mb-4 md:mb-0">&copy; {new Date().getFullYear()} ED Essentials. All rights reserved.</p>
                <div className="flex items-center space-x-4">
                    <p className="text-sm">Follow us on Instagram</p>
                    <a href="https://www.instagram.com/ed_essentials_/" target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:text-brand-primary transition-colors">
                        <InstagramIcon className="w-6 h-6" />
                    </a>
                </div>
            </div>
        </footer>
    );
};
