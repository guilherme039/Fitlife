
import React, { useState, useRef } from 'react';
import type { Testimonial } from '../types';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const testimonialsData: Testimonial[] = [
  {
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=100&auto=format&fit=crop',
    quote: "O Alex mudou completamente minha perspectiva sobre fitness. Perdi 15kg e ganhei uma confiança que nunca tive. Ele é mais que um treinador, é um mentor!",
    name: 'Mariana Silva',
    role: 'Cliente Satisfeita',
  },
  {
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    quote: "Profissionalismo e conhecimento incríveis. Cada treino é desafiador e motivante. Os resultados apareceram muito mais rápido do que eu esperava.",
    name: 'João Pedro',
    role: 'Cliente Satisfeito',
  },
   {
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
    quote: "Eu tinha dificuldade em manter a consistência, mas com o apoio do Alex, o treino se tornou a melhor parte do meu dia. Recomendo 100%!",
    name: 'Carla Souza',
    role: 'Cliente Satisfeita',
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.2, triggerOnce: true });

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };
  
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-black" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Depoimentos</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">O Que Meus Clientes Dizem</h3>
        </div>
        <div className={`relative max-w-3xl mx-auto transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '200ms' }}>
           <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 flex flex-col items-center text-center transition-opacity duration-500">
              <img src={currentTestimonial.image} alt={currentTestimonial.name} className="w-24 h-24 rounded-full mb-6 border-4 border-cyan-500" />
              <p className="text-gray-400 italic mb-6 h-24">"{currentTestimonial.quote}"</p>
              <h4 className="text-xl font-bold text-white">{currentTestimonial.name}</h4>
              <p className="text-cyan-400">{currentTestimonial.role}</p>
            </div>
            <button 
              onClick={handlePrev} 
              aria-label="Depoimento anterior"
              className="absolute top-1/2 left-0 md:-left-16 transform -translate-y-1/2 bg-gray-800/50 hover:bg-cyan-500/50 p-3 rounded-full transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
             <button 
              onClick={handleNext} 
              aria-label="Próximo depoimento"
              className="absolute top-1/2 right-0 md:-right-16 transform -translate-y-1/2 bg-gray-800/50 hover:bg-cyan-500/50 p-3 rounded-full transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
