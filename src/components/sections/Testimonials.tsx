'use client';

import Carousel from '../ui/Carousel';

const testimonials = [
  {
    name: 'María González',
    content: 'Después de mi accidente, pensé que nunca volvería a caminar normalmente. Gracias al increíble equipo de Dactina, no solo recuperé mi movilidad completamente, sino que ahora me siento más fuerte que antes. Su enfoque personalizado y dedicación hicieron toda la diferencia en mi proceso de recuperación.',
  },
  {
    name: 'Carlos Rodríguez',
    content: 'Llevaba años luchando con dolor crónico de espalda que limitaba cada aspecto de mi vida. El tratamiento que recibí aquí no solo eliminó mi dolor, sino que me enseñó técnicas para mantenerme saludable. Ahora puedo jugar con mis hijos sin limitaciones.',
  },
  {
    name: 'Ana Martínez',
    content: 'Mi recuperación después de la cirugía de rodilla fue mucho más rápida de lo esperado gracias a Dactina. El equipo me acompañó en cada paso, motivándome cuando me sentía desanimada. Hoy puedo correr maratones nuevamente, algo que creí imposible.',
  },
  {
    name: 'Roberto Silva',
    content: 'Como atleta profesional, una lesión en el hombro amenazó mi carrera. El programa de rehabilitación de Dactina no solo me devolvió al campo de juego, sino que mejoró mi rendimiento. Su conocimiento y tecnología avanzada fueron fundamentales para mi regreso triunfal.',
  },
  {
    name: 'Elena Vásquez',
    content: 'Después del derrame cerebral, mi familia y yo pensamos que mi vida independiente había terminado. El equipo de Dactina me demostró lo contrario. Recuperé el habla, la movilidad y la confianza. Ahora vivo plenamente gracias a su tratamiento integral y su apoyo emocional constante.',
  },
  {
    name: 'Jorge Hernández',
    content: 'La artritis había convertido las tareas más simples en un desafío diario. Con el tratamiento innovador de Dactina, no solo reduje significativamente el dolor, sino que recuperé la flexibilidad y fuerza en mis manos. Puedo volver a trabajar como carpintero, mi verdadera pasión.',
    bgColor: 'bg-gradient-to-br from-[var(--lightBlue)] via-[var(--green)] to-[var(--lightYellow)]',
    textColor: 'text-[var(--dark)]',
    avatarBg: 'bg-gradient-to-br from-[var(--blue)] to-[var(--green)]'
  }
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className={`bg-[var(--lightYellow)] text-[var(--dark)] p-12 md:p-16 rounded-3xl transform transition-all duration-500 min-h-[400px] md:min-h-[500px] flex flex-col justify-center items-center text-center`}>
      <div className={`bg-[var(--blue)] w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white font-bold text-2xl md:text-3xl mb-8 shadow-xl`}>
        {testimonial.name.split(' ').map(n => n[0]).join('')}
      </div>

      <blockquote className="text-lg md:text-2xl leading-relaxed mb-8 max-w-4xl font-medium italic">
        &quot;{testimonial.content}&quot;
      </blockquote>

      <div className="text-xl md:text-2xl font-bold text-[var(--pink)]">
        {testimonial.name}
      </div>
    </div>
  );
}

export default function Testimonials() {
  // Create slides with one testimonial per slide
  const testimonialSlides = testimonials.map((testimonial, index) => (
    <div key={index} className="px-4 md:px-8">
      <TestimonialCard testimonial={testimonial} />
    </div>
  ));

  return (
    <section id="testimonials" className="py-20 bg-[var(--lightPink)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--dark)] mb-6">
            Historias de <span className="text-[var(--pink)]">Recuperación</span>
          </h2>
          <p className="text-xl text-[var(--gray)] max-w-3xl mx-auto leading-relaxed">
            Conoce las experiencias de nuestros pacientes y cómo sus vidas han cambiado
            gracias a nuestros tratamientos especializados de rehabilitación física.
          </p>
        </div>

        <div className="mb-12">
          <Carousel
            autoSlide={true}
            autoSlideInterval={8000}
            showDots={true}
            showArrows={true}
            className="max-w-5xl mx-auto"
          >
            {testimonialSlides}
          </Carousel>
        </div>

        <div className="text-center p-6 rounded-3xl">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--purple)] mb-4">¿Listo para Comenzar tu Recuperación?</h3>
          <p className="text-[var(--gray)] mb-6 text-lg">
            Permítenos ayudarte a alcanzar tus metas de rehabilitación con nuestros tratamientos personalizados y especializados.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[var(--pink)] text-[var(--lightPink)] px-10 py-4 rounded-2xl font-bold text-lg hover:bg-[var(--purple)] transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Agenda tu Consulta
          </button>
        </div>
      </div>
    </section>
  );
}
