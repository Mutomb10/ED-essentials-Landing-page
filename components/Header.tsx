import React from 'react';

const Logo: React.FC = () => (
    <div className="h-20 w-auto">
        <svg
            viewBox="0 0 160 195"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
        >
            <defs>
                <style>
                    {`
                      .serif-logo { font-family: 'Playfair Display', serif; font-weight: 600; }
                      .sans-logo { font-family: 'Inter', sans-serif; font-weight: 400; text-transform: uppercase; }
                    `}
                </style>
            </defs>
            
            {/* Optional: if you want the exact background color from the image file */}
            <circle cx="80" cy="80" r="80" fill="#FBF7F3" />
            
            {/* Outer Ring */}
            <circle cx="80" cy="80" r="70" fill="none" stroke="#A98E77" strokeWidth="2" />

            {/* Monogram E & D - positioned to replicate the original kerning */}
            <text
                x="80"
                y="115"
                className="serif-logo"
                fontSize="100"
                fill="#4B423D"
                textAnchor="middle"
            >
                <tspan dx="-22">E</tspan>
                <tspan dx="-38">D</tspan>
            </text>

            {/* Essentials Text */}
            <text
                x="80"
                y="178"
                className="sans-logo"
                fontSize="18"
                fill="#A98E77"
                letterSpacing="3"
                textAnchor="middle"
            >
                Essentials
            </text>
        </svg>
    </div>
);


export const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-bg/80 shadow-md backdrop-blur-lg' : 'bg-brand-bg'}`}>
            <nav className="container mx-auto px-6 py-2">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                       <Logo />
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#in-stock" className="text-brand-text hover:text-brand-accent transition-colors">In Stock</a>
                        <a href="#on-order" className="text-brand-text hover:text-brand-accent transition-colors">On Order</a>
                        <a href="#contact" className="text-brand-text hover:text-brand-accent transition-colors">Contact</a>
                    </div>
                    <a href="https://www.instagram.com/ed_essentials_/" target="_blank" rel="noopener noreferrer" className="hidden md:inline-block bg-brand-primary text-brand-text font-medium py-2 px-4 rounded-lg hover:bg-brand-accent hover:text-white transition-all transform hover:scale-105">
                        Follow on Instagram
                    </a>
                </div>
            </nav>
        </header>
    );
};