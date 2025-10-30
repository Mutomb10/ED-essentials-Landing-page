
import React from 'react';
import { PhoneIcon } from './icons/PhoneIcon';
import { TruckIcon } from './icons/TruckIcon';
import { WhatsappIcon } from './icons/WhatsappIcon';

export const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="py-16 sm:py-24 bg-brand-secondary">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-text mb-4">Get In Touch</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
                    We're here to help with your orders and inquiries. Reach out to us through any of the channels below.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    
                    <div className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center">
                        <WhatsappIcon className="w-12 h-12 text-brand-accent mb-4" />
                        <h3 className="text-xl font-bold text-brand-text mb-2">WhatsApp Orders</h3>
                        <p className="text-gray-600 mb-4">Click below to chat with us directly for orders and questions.</p>
                        <a href="https://wa.me/264817889170" target="_blank" rel="noopener noreferrer" className="text-brand-accent font-semibold hover:underline">081 788 9170</a>
                        <a href="https://wa.me/264856411058" target="_blank" rel="noopener noreferrer" className="text-brand-accent font-semibold hover:underline">085 641 1058</a>
                    </div>
                    
                    <div className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center">
                        <PhoneIcon className="w-12 h-12 text-brand-accent mb-4" />
                        <h3 className="text-xl font-bold text-brand-text mb-2">Phone Inquiries</h3>
                        <p className="text-gray-600 mb-4">Prefer to call? We're available during business hours.</p>
                         <p className="text-brand-accent font-semibold">081 788 9170</p>
                         <p className="text-brand-accent font-semibold">085 641 1058</p>
                    </div>

                    <div className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center">
                        <TruckIcon className="w-12 h-12 text-brand-accent mb-4" />
                        <h3 className="text-xl font-bold text-brand-text mb-2">Delivery Information</h3>
                        <p className="text-gray-600">We deliver Monday to Friday via Windhoek Courier for your convenience.</p>
                    </div>

                </div>
            </div>
        </section>
    );
};
