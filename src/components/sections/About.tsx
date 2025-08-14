import Image from 'next/image';
// import { CheckCircleIcon, LightBulbIcon, UsersIcon, TrophyIcon } from '@heroicons/react/24/outline';

// const features = [
//     {
//         icon: LightBulbIcon,
//         title: 'Innovation',
//         description: 'We bring cutting-edge solutions to transform your business challenges into opportunities.'
//     },
//     {
//         icon: UsersIcon,
//         title: 'Collaboration',
//         description: 'Our team works closely with you to understand your needs and deliver personalized solutions.'
//     },
//     {
//         icon: TrophyIcon,
//         title: 'Excellence',
//         description: 'We maintain the highest standards of quality in every project we undertake.'
//     },
//     {
//         icon: CheckCircleIcon,
//         title: 'Reliability',
//         description: 'Count on us for consistent, dependable service that meets your deadlines and expectations.'
//     }
// ];

export default function About() {
    return (
        <section id="about" className="py-20 bg-[var(--peach)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto relative text-center mb-16 flex flex-col items-center">
                    <div className="flex justify-evenly w-full">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--dark)] mb-6">
                            Hola! Soy
                        </h2>
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--dark)] mb-6">
                            <span className="text-[var(--pink)]">Daniela</span>
                        </h2>
                    </div>

                    <div className='bg-[var(--blue)] max-w-3xl w-[700px] h-[363px] rounded-3xl'></div>

                    <Image
                        src="/meImg.png"
                        alt="Daniela"
                        width={300}
                        height={300}
                        className="mx-auto absolute bottom-0 left-1/2 transform -translate-x-1/2"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <div>
                        <h3 className="text-3xl font-bold text-[var(--purple)] mb-6">Mi historia</h3>
                        <p className="text-[var(--gray)] mb-6 leading-relaxed">
                        Me complace compartir mi historia contigo. Soy fisioterapeuta por parte de la UNAM (Facultad de Medicina), y actualmente me encuentro inmersa en estudios de profundización en pediatría en el Hospital Infantil de México &quot;Federico Gómez&quot;. A lo largo de mi trayecto académico y profesional he recorrido un fascinante camino de aprendizaje y desarrollo.
                        </p>
                        <p className="text-[var(--gray)] leading-relaxed">
                        En Dactina, creemos en el poder de la fisioterapia para transformar y mejorar la calidad de vida de nuestros pacientes. Nuestro compromiso es brindarte un servicio excepcional guiado por una apasionada por su profesión.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-blue-50 p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-2">1/1</div>
                        <div className="text-[var(--gray)]">Citas a domicilio o atención en clínica</div>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
                        <div className="text-[var(--gray)]">Clientes Satisfechos</div>
                        </div>
                        <div className="bg-green-50 p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">5+</div>
                        <div className="text-[var(--gray)]">Años de Experiencia</div>
                        </div>
                        <div className="bg-orange-50 p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                        <div className="text-[var(--gray)]">Atención Personalizada</div>
                        </div>
                    </div>
                </div>

                {/* <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center group hover:scale-105 transition-transform duration-200">
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-200">
                            <feature.icon className="w-8 h-8 text-blue-600" />
                        </div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div> */}
            </div>
        </section>
    );
}
