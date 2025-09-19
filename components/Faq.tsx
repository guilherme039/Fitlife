
import React, { useState, useRef } from 'react';
import type { FaqItem } from '../types';
import { ChevronDownIcon, ChevronUpIcon } from './icons/ArrowIcons';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const faqData: FaqItem[] = [
  {
    question: "Preciso ter experiência prévia com exercícios?",
    answer: "Não! Meus programas são 100% personalizados para o seu nível atual, seja você um iniciante completo ou um atleta experiente. O mais importante é começar.",
  },
  {
    question: "Com que frequência devo treinar?",
    answer: "A frequência ideal depende dos seus objetivos, disponibilidade e nível de condicionamento. Durante nossa avaliação inicial, definiremos a melhor frequência para você, que pode variar de 2 a 5 vezes por semana.",
  },
  {
    question: "Os treinos são presenciais ou online?",
    answer: "Ofereço ambas as modalidades. Podemos fazer treinos presenciais na academia, em sua casa, ou treinos online por videochamada, oferecendo flexibilidade total para sua rotina.",
  },
  {
    question: "Em quanto tempo verei resultados?",
    answer: "Resultados variam de pessoa para pessoa, mas com consistência no treino e na dieta, a maioria dos clientes começa a notar mudanças significativas em 4 a 8 semanas, como mais energia, força e mudanças na composição corporal.",
  },
];

const FaqAccordionItem: React.FC<{ item: FaqItem; isOpen: boolean; onClick: () => void; }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-800">
      <button
        className="w-full flex justify-between items-center text-left py-6"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <h4 className="text-lg md:text-xl font-semibold text-white">{item.question}</h4>
        <span className="text-cyan-400">
          {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <p className="pb-6 text-gray-400 leading-relaxed">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <section id="faq" className="py-20 md:py-32 bg-gray-900" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Perguntas Frequentes</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Tirando Suas Dúvidas</h3>
        </div>
        <div className="max-w-3xl mx-auto">
            {faqData.map((item, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <FaqAccordionItem 
                      item={item}
                      isOpen={openIndex === index}
                      onClick={() => handleClick(index)}
                  />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
