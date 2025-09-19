
import React, { useRef } from 'react';
import type { PricingPlan } from '../types';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const plans: PricingPlan[] = [
  {
    name: 'Plano Start',
    price: 'R$ 299',
    description: 'Ideal para quem está começando e busca orientação profissional.',
    features: [
      'Avaliação física inicial',
      '1 treino por semana',
      'Plano de treino mensal',
      'Suporte via WhatsApp',
    ],
  },
  {
    name: 'Plano Pro',
    price: 'R$ 499',
    description: 'O pacote mais popular para resultados consistentes e acompanhamento de perto.',
    features: [
      'Tudo do Plano Start',
      '2 treinos por semana',
      'Consultoria nutricional básica',
      'Ajustes quinzenais no plano',
    ],
    isPopular: true,
  },
  {
    name: 'Plano Elite',
    price: 'R$ 799',
    description: 'Para quem busca a transformação completa com suporte premium.',
    features: [
      'Tudo do Plano Pro',
      '3 treinos por semana',
      'Consultoria nutricional completa',
      'Contato direto 24/7',
    ],
  },
];

const PricingCard: React.FC<PricingPlan> = ({ name, price, description, features, isPopular }) => (
  <div className={`relative bg-gray-900/50 p-8 rounded-lg border ${isPopular ? 'border-cyan-500' : 'border-gray-800'} flex flex-col h-full`}>
    {isPopular && (
      <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-cyan-500 text-black px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
        Mais Popular
      </div>
    )}
    <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
    <p className="text-gray-400 mb-6">{description}</p>
    <p className="text-5xl font-black text-white mb-6">{price}<span className="text-lg font-medium text-gray-400">/mês</span></p>
    <ul className="space-y-4 text-gray-300 mb-8 flex-grow">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <svg className="w-6 h-6 text-cyan-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <a href="#contact" className={`mt-auto w-full text-center font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider transition-all duration-300 ${isPopular ? 'bg-cyan-500 text-black hover:bg-cyan-400' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>
      Escolher Plano
    </a>
  </div>
);

const Pricing: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });

  return (
    <section id="pricing" className="py-20 md:py-32 bg-black" ref={sectionRef}>
      <div className="container mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Planos e Preços</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12">Encontre o Plano Perfeito Para Você</h3>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <PricingCard {...plan} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
