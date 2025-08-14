'use client';

import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--dark)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-[var(--pink)] mb-4">Dactina</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transformando vidas a través de la rehabilitación física especializada. 
              Nos dedicamos a ayudar a nuestros pacientes a recuperar su movilidad, 
              fuerza y confianza para vivir sin limitaciones.
            </p>
            <div className="space-y-3">
              <div className="flex items-center">
                <EnvelopeIcon className="w-5 h-5 text-[var(--lightBlue)] mr-3" />
                <span className="text-gray-300">contacto@dactina.com</span>
              </div>
              <div className="flex items-center">
                <PhoneIcon className="w-5 h-5 text-[var(--lightBlue)] mr-3" />
                <span className="text-gray-300">+52 (55) 1234-5678</span>
              </div>
              <div className="flex items-center">
                <MapPinIcon className="w-5 h-5 text-[var(--lightBlue)] mr-3" />
                <span className="text-gray-300">Av. Rehabilitación 123, Col. Salud, CDMX 01234</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--lightYellow)]">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {[
                { name: 'Inicio', href: '#landing' },
                { name: 'Nosotros', href: '#about' },
                { name: 'Servicios', href: '#services' },
                { name: 'Testimonios', href: '#testimonials' },
                { name: 'Preguntas', href: '#faq' },
                { name: 'Contacto', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(link.href.substring(1));
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-gray-300 hover:text-[var(--lightBlue)] transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--lightYellow)]">Especialidades</h4>
            <ul className="space-y-2">
              {[
                'Fisioterapia Ortopédica',
                'Rehabilitación Neurológica',
                'Terapia Deportiva',
                'Rehabilitación Post-Quirúrgica',
                'Terapia del Dolor',
                'Consultas Especializadas'
              ].map((service) => (
                <li key={service}>
                  <span className="text-gray-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--pink)]/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Dactina Centro de Rehabilitación. Todos los derechos reservados.
            </div>
            
            <div className="flex space-x-6">
              <button
                onClick={scrollToTop}
                className="text-gray-400 hover:text-[var(--lightBlue)] transition-colors duration-200 text-sm font-medium"
              >
                Volver Arriba
              </button>
              <span className="text-gray-400 text-sm hover:text-[var(--lightYellow)] transition-colors duration-200 cursor-pointer">
                Política de Privacidad
              </span>
              <span className="text-gray-400 text-sm hover:text-[var(--lightYellow)] transition-colors duration-200 cursor-pointer">
                Términos de Servicio
              </span>
            </div>
          </div>
          
          {/* Additional info section */}
          <div className="mt-8 pt-6 border-t border-[var(--purple)]/20">
            <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
              <div className="bg-[var(--purple)]/10 p-4 rounded-lg">
                <h5 className="font-semibold text-[var(--lightYellow)] mb-2">Horarios de Atención</h5>
                <p className="text-gray-300 text-sm">Lunes - Viernes: 7:00 AM - 8:00 PM</p>
                <p className="text-gray-300 text-sm">Sábados: 8:00 AM - 2:00 PM</p>
                <p className="text-gray-300 text-sm">Domingos: Cerrado</p>
              </div>
              
              <div className="bg-[var(--blue)]/10 p-4 rounded-lg">
                <h5 className="font-semibold text-[var(--lightYellow)] mb-2">Emergencias</h5>
                <p className="text-gray-300 text-sm">Línea de emergencia 24/7</p>
                <p className="text-[var(--lightBlue)] text-sm font-medium">+52 (55) 9999-0000</p>
                <p className="text-gray-300 text-sm">Para urgencias médicas</p>
              </div>
              
              <div className="bg-[var(--peach)]/10 p-4 rounded-lg">
                <h5 className="font-semibold text-[var(--lightYellow)] mb-2">Síguenos</h5>
                <p className="text-gray-300 text-sm">Mantente al día con</p>
                <p className="text-gray-300 text-sm">consejos de rehabilitación</p>
                <p className="text-[var(--pink)] text-sm font-medium">@DactinaRehabilitacion</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
