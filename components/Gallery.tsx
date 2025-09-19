
import React, { useRef } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const images = [
  'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop'
];

const Gallery: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });
  
  return (
    <section id="gallery" className="py-20 md:py-32 bg-gradient-to-t from-black to-gray-900" ref={sectionRef}>
       <div className="container mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Galeria</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12">Inspire Sua Transformação</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div 
              key={index}
              className={`overflow-hidden rounded-lg shadow-lg shadow-cyan-900/20 group transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <img 
                src={src} 
                alt={`Galeria de fitness ${index + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
