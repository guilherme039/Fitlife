
import React, { useRef } from 'react';
import type { Feature } from '../types';
import { TargetIcon, ClipboardIcon, ZapIcon, HeartIcon } from './icons/FeatureIcons';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const featuresData: Feature[] = [
  {
    icon: <TargetIcon />,
    title: "Planos Personalizados",
    description: "Crio programas de treino e nutrição exclusivos para seus objetivos, tipo de corpo e estilo de vida.",
  },
  {
    icon: <ClipboardIcon />,
    title: "Acompanhamento Constante",
    description: "Estou sempre disponível para ajustar seu plano, tirar dúvidas e garantir que você esteja no caminho certo.",
  },
  {
    icon: <ZapIcon />,
    title: "Foco em Resultados",
    description: "Utilizo métodos comprovados para garantir que você alcance resultados visíveis e duradouros.",
  },
  {
    icon: <HeartIcon />,
    title: "Ambiente Motivador",
    description: "Mais do que um treinador, serei seu parceiro de motivação para superar todos os desafios.",
  },
];

const FeatureCard: React.FC<Feature> = ({ icon, title, description }) => (
  <div className="bg-gray-900/50 p-6 h-full rounded-lg border border-gray-800 text-center">
    <div className="mb-4 text-cyan-400 inline-block">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const WhyChooseUs: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });

  return (
    <section id="why-us" className="py-20 md:py-32 bg-gray-900" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Por que me escolher?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Seu Sucesso é a Minha Missão</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuresData.map((feature, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <FeatureCard {...feature} />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
