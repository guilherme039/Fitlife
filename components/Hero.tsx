import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1920&auto=format&fit=crop')" }}></div>
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      
      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-4 animate-fade-in-down">
          Transforme seu <span className="text-cyan-400">Corpo</span>
        </h1>
        <p className="text-lg md:text-2xl font-light text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Alcance seus objetivos de fitness com um treinamento personalizado, focado em resultados reais e duradouros.
        </p>
        <a 
          href="#contact" 
          className="inline-block bg-cyan-500 text-black font-bold py-4 px-10 rounded-full text-lg uppercase tracking-wider hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 transform hover:-translate-y-1 transition-all duration-300 animate-fade-in-up" 
          style={{ animationDelay: '1s' }}
        >
          Comece Agora
        </a>
      </div>
       {/* FIX: Removed non-standard "jsx" prop from the <style> tag to fix TypeScript error. */}
       <style>{`
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 1s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;
