'use client';

import { ShieldExclamationIcon, BoltIcon, HeartIcon } from '@heroicons/react/24/outline';

const services = [
  {
    icon: ShieldExclamationIcon,
    title: 'Prevention',
    description: 'No necesitas de una lesión para cuidar tu salud. Toma acción hoy mismo para evitar que estas lleguen. Te asesoramos con programas de prevención personalizados.',
    bgColor: 'bg-gradient-to-br from-purple-100 to-pink-100',
    iconColor: 'text-purple-600',
    accentColor: 'bg-purple-600'
  },
  {
    icon: BoltIcon,
    title: 'Lesiones deportivas',
    description: 'Tratamiento y prevención de lesiones deportivas para mejorar tu rendimiento. Te ayudamos a volver más fuerte que nunca. Con un enfoque integral y personalizado.',
    bgColor: 'bg-gradient-to-br from-blue-100 to-cyan-100',
    iconColor: 'text-blue-600',
    accentColor: 'bg-blue-600'
  },
  {
    icon: HeartIcon,
    title: 'Rehabilitación posoperatoria',
    description: 'Recuperación integral para pacientes después de una cirugía. Un paso vital en la búsqueda del éxito de una cirugía.',
    bgColor: 'bg-gradient-to-br from-green-100 to-emerald-100',
    iconColor: 'text-green-600',
    accentColor: 'bg-green-600'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[var(--lightBlue)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--dark)] mb-6">
            Nuestros <span className="text-[var(--pink)]">Servicios</span>
          </h2>
          <p className="text-xl text-[var(--gray)] max-w-3xl mx-auto leading-relaxed">
            Te presentamos una amplia gama de enfoques de servicio cuidadosamente diseñados para satisfacer tus necesidades y demandas. Nuestro trabajo abarca desde fisioterapia neurológica hasta rehabilitación postoperatoria, terapia ortopédica y deportiva, atención especializada en población geriátrica y pediátrica.
          </p>
        </div>

        {/* Colorful Disordered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            // Create different heights and animations for disorder effect
            const heights = ['h-80', 'h-96', 'h-88', 'h-92', 'h-84', 'h-90'];
            const delays = ['delay-0', 'delay-75', 'delay-150', 'delay-225', 'delay-300', 'delay-375'];
            const transforms = [
              'hover:rotate-1 hover:scale-105',
              'hover:-rotate-1 hover:scale-105', 
              'hover:rotate-2 hover:scale-105',
              'hover:-rotate-2 hover:scale-105',
              'hover:rotate-1 hover:scale-105',
              'hover:-rotate-1 hover:scale-105'
            ];
            
            return (
              <div 
                key={index} 
                className={`${service.bgColor} ${heights[index]} ${transforms[index]} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${delays[index]} backdrop-blur-sm group`}
              >
                <div className={`${service.iconColor} w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-white/70 shadow-md group-hover:shadow-lg transition-shadow duration-300`}>
                  <service.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[var(--pink)] text-[var(--lightBlue)] px-8 py-4 rounded-lg font-semibold hover:bg-[var(--purple)] transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Haz tu cita ahora
          </button>
        </div>
      </div>
    </section>
  );
}
