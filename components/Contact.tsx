
import React, { useState, useRef } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.2, triggerOnce: true });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Enviando...');
    // Simulação de envio
    setTimeout(() => {
      setStatus('Mensagem enviada com sucesso!');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus(''), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-gray-900" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Entre em contato</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Vamos Começar Sua Transformação</h3>
        </div>
        <div className={`max-w-2xl mx-auto transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="sr-only">Nome</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome" 
                required
                className="w-full bg-gray-800 text-white p-4 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300"
              />
            </div>
             <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                type="email" 
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu email" 
                required
                className="w-full bg-gray-800 text-white p-4 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300"
              />
            </div>
             <div>
              <label htmlFor="message" className="sr-only">Mensagem</label>
              <textarea 
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Sua mensagem" 
                required
                className="w-full bg-gray-800 text-white p-4 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300"
              ></textarea>
            </div>
            <div className="text-center">
              <button 
                type="submit" 
                className="inline-block bg-cyan-500 text-black font-bold py-4 px-10 rounded-full text-lg uppercase tracking-wider hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 transform hover:-translate-y-1 transition-all duration-300"
              >
                Enviar Mensagem
              </button>
            </div>
            {status && <p className="text-center mt-4 text-cyan-400">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
