'use client';

import { ChevronDownIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

export default function Landing() {
    const scrollToAbout = () => {
        const element = document.getElementById('about');
        if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        }
    };

    return (
        <section id="landing" className="min-h-screen flex items-center justify-center bg-[var(--green)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto mt-[6em]">
                    <p className="max-w-[800px] mx-auto text-xl md:text-xl text-[var(--purple)] font-bold">
                        Bienvenida a Dactina, tu espacio para la recuperación y bienestar físico.
                    </p>

                    <button 
                        onClick={scrollToAbout} // TODO: Change to book the appointment
                        className="bg-[var(--pink)] text-[var(--green)] px-8 py-4 rounded-lg font-semibold my-6 hover:bg-[var(--purple)] hover:text-[var(--green)] transition-colors duration-200 shadow-lg hover:shadow-xl"
                    >
                        Agenda una cita ahora
                    </button>

                    <div className='relative mt-16'>
                        <div className='absolute inset-x-0 top-[-48px]'>
                            <h1 className="text-3xl md:text-5xl font-bold text-[var(--purple)]">
                                Transformamos limitaciones
                            </h1>
                            <h1 className="text-3xl md:text-5xl font-bold text-[var(--green)] mt-3">
                                En oportunidades
                            </h1>
                        </div>

                        <Image 
                            src="/heroImg2.jpg" 
                            alt="Child receiving therapy" 
                            width={700}
                            height={300}
                            className="mx-auto mb-8 rounded-3xl shadow-lg"
                        />
                    </div>

                    {/* Scroll indicator */}
                    <div className="flex justify-center">
                        <button 
                            onClick={scrollToAbout}
                            className="animate-bounce p-2 rounded-full hover:bg-[var(--pink)] transition-colors duration-200"
                            aria-label="Scroll down"
                        >
                            <ChevronDownIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
