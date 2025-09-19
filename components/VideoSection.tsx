
import React, { useRef } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const VideoSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.2, triggerOnce: true });

  return (
    <section id="video-demo" className="py-20 md:py-32 bg-gray-900" ref={sectionRef}>
      <div className="container mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Demonstrações em Vídeo</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Veja a Execução Perfeita</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12">
            A forma correta é a chave para maximizar os resultados e prevenir lesões. Assista a alguns exemplos de exercícios para entender a técnica que vamos aprimorar juntos.
          </p>
        </div>
        <div className={`max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl shadow-cyan-900/40 border-2 border-cyan-500/30 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '200ms' }}>
          <div className="aspect-video">
            <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/6kxT-enixcU?si=DGeCtTmAZErruBzw" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen>
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
