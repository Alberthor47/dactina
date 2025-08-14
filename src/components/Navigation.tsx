'use client';

import { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

const leftNavItems = [
    { name: 'Inicio', href: '#landing' },
    { name: 'Nosotros', href: '#about' },
    { name: 'Servicios', href: '#services' },
];

const rightNavItems = [
    { name: 'Testimonios', href: '#testimonials' },
    { name: 'Preguntas', href: '#faq' },
    { name: 'Contacto', href: '#contact' },
];

const allNavItems = [...leftNavItems, ...rightNavItems];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('landing');
    const [logoError, setLogoError] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const sections = allNavItems.map(item => item.href.substring(1));
            const currentSection = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                const rect = element.getBoundingClientRect();
                return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            
            if (currentSection) {
                setActiveSection(currentSection);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (href: string) => {
        const element = document.getElementById(href.substring(1));
        if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        }
        setIsOpen(false);
    };

    return (
        <nav className="fixed top-0 w-full bg-[var(--peach)]/0 backdrop-blur-md shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 md:grid md:grid-cols-3">
                
                {/* Left Navigation Items - Hidden on mobile, shown on desktop */}
                <div className="hidden md:flex items-baseline space-x-4 justify-start">
                    {leftNavItems.map((item) => (
                        <button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                            activeSection === item.href.substring(1)
                            ? 'text-[var(--pink)]'
                            : 'text-[var(--purple)] hover:text-[var(--dark)] hover:shadow-md hover:cursor-pointer'
                        }`}
                        >
                        {item.name}
                        </button>
                    ))}
                </div>

                {/* Logo - Centered on both mobile and desktop */}
                <div className="flex-shrink-0 md:flex md:justify-center">
                    <div className="flex items-center justify-center">
                        {!logoError ? (
                            <Image 
                                src="/NomTranspR.png" 
                                alt="Dactina Logo" 
                                width={80}
                                height={80}
                                className="h-10 w-auto"
                                onError={() => setLogoError(true)}
                                priority
                            />
                        ) : (
                            <h1 className="text-2xl font-bold text-[var(--pink)]">Dactina</h1>
                        )}
                    </div>
                </div>

                {/* Right Navigation Items - Hidden on mobile, shown on desktop */}
                <div className="hidden md:flex items-baseline space-x-4 justify-end">
                    {rightNavItems.map((item) => (
                        <button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                            activeSection === item.href.substring(1)
                            ? 'text-[var(--pink)]'
                            : 'text-[var(--purple)] hover:text-[var(--dark)] hover:shadow-md hover:cursor-pointer'
                        }`}
                        >
                        {item.name}
                        </button>
                    ))}
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="bg-gray-50 inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[var(--pink)] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                    >
                    {isOpen ? (
                        <XMarkIcon className="block h-6 w-6" />
                    ) : (
                        <Bars3Icon className="block h-6 w-6" />
                    )}
                    </button>
                </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[var(--peach)]/0 border-t">
                        {allNavItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.href)}
                                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                                activeSection === item.href.substring(1)
                                    ? 'text-[var(--pink)] bg-blue-50'
                                    : 'text-gray-700 hover:text-[var(--pink)] hover:bg-gray-50'
                                }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
