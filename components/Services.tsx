
import React, { useRef } from 'react';
import type { Service } from '../types';
import { DumbbellIcon, UsersIcon, NutritionIcon } from './icons/ServiceIcons';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const servicesData: Service[] = [
  {
    icon: <DumbbellIcon />,
    title: "Treinamento 1-para-1",
    description: "Sessões totalmente personalizadas para maximizar seus resultados, com atenção total aos seus objetivos e necessidades.",
    price: "A partir de R$150/sessão",
  },
  {
    icon: <UsersIcon />,
    title: "Treinamento em Dupla",
    description: "Motive-se treinando com um amigo ou parceiro. Planos adaptados para dois, mantendo o foco e a diversão.",
    price: "A partir de R$100/pessoa",
  },
  {
    icon: <NutritionIcon />,
    title: "Consultoria Nutricional",
    description: "Planos alimentares e orientação para complementar seu treino e acelerar a conquista dos seus objetivos.",
    price: "A partir de R$250/mês",
  },
];

const ServiceCard: React.FC<Service> = ({ icon, title, description, price }) => (
  <div className="bg-gray-900/50 p-8 h-full rounded-lg border border-gray-800 hover:border-cyan-500/50 hover:-translate-y-2 transition-all duration-300 group">
    <div className="mb-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 mb-4 h-24">{description}</p>
    <p className="font-semibold text-cyan-400">{price}</p>
  </div>
);


const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-black to-gray-900" ref={sectionRef}>
      <div className="container mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Meus Serviços</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12">Programas Feitos Para Você</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
