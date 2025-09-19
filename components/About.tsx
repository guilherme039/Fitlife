
import React, { useRef } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="py-20 md:py-32 bg-black overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className={`relative transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
             <div className="absolute -inset-2 border-4 border-cyan-500/50 rounded-lg transform -rotate-2"></div>
            <img 
              src="https://images.unsplash.com/photo-1577221084712-45b044c67994?q=80&w=600&auto=format&fit=crop" 
              alt="Personal Trainer Alexandre Costa" 
              className="rounded-lg shadow-2xl shadow-cyan-900/40 relative z-10"
            />
          </div>
          <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
            <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Quem sou eu</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Alexandre "Alex" Costa</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Com mais de 10 anos de experiência na indústria de fitness, sou um personal trainer certificado apaixonado por ajudar as pessoas a descobrirem seu potencial máximo. Minha abordagem combina ciência do exercício, nutrição e psicologia motivacional para criar programas que não apenas transformam corpos, mas também mudam vidas.
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Acredito que o fitness é uma jornada, não um destino. Meu objetivo é equipá-lo com as ferramentas e a confiança para fazer da saúde e do bem-estar um estilo de vida sustentável. Vamos trabalhar juntos para quebrar barreiras e superar seus limites.
            </p>
            <div className="flex space-x-6">
                <div className="text-center">
                    <p className="text-4xl font-bold text-cyan-400">10+</p>
                    <p className="text-gray-500">Anos de Experiência</p>
                </div>
                 <div className="text-center">
                    <p className="text-4xl font-bold text-cyan-400">500+</p>
                    <p className="text-gray-500">Clientes Satisfeitos</p>
                </div>
                 <div className="text-center">
                    <p className="text-4xl font-bold text-cyan-400">15+</p>
                    <p className="text-gray-500">Certificações</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
