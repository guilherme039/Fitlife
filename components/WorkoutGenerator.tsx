
import React, { useState, useRef } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface Exercise {
  name: string;
  sets: string;
  reps: string;
  description: string;
}

interface WorkoutPlan {
  planTitle: string;
  exercises: Exercise[];
}

const somatotypesImageUrl = "https://image.tuasaude.com/media/article/ml/aw/como-identificar-o-seu-biotipo_55732.jpg?width=686&height=487";


const WorkoutGenerator: React.FC = () => {
  const [goal, setGoal] = useState('build-muscle');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1, triggerOnce: true });
  const imageRef = useRef<HTMLImageElement>(null);
  const isImageVisible = useIntersectionObserver(imageRef, { threshold: 0.1, triggerOnce: true });

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      planTitle: { type: Type.STRING },
      exercises: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            sets: { type: Type.STRING },
            reps: { type: Type.STRING },
            description: { type: Type.STRING },
          },
          required: ['name', 'sets', 'reps', 'description'],
        },
      },
    },
    required: ['planTitle', 'exercises'],
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPlan(null);

    const goalText = {
        'build-muscle': 'construir massa muscular',
        'lose-weight': 'perder peso',
        'stamina': 'melhorar a resistência'
    }[goal];

    const prompt = `Você é um personal trainer especialista. Crie um plano de treino de amostra para um dia, focado em um indivíduo de nível iniciante com o objetivo de ${goalText}. O plano deve incluir de 5 a 6 exercícios. Para cada exercício, forneça o nome, número de séries, número de repetições e uma breve descrição de uma frase sobre a forma correta, com dicas claras para iniciantes. Responda apenas com o objeto JSON que corresponda estritamente ao esquema fornecido.`;
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
      });

      const jsonText = response.text.trim();
      const generatedPlan = JSON.parse(jsonText);
      setPlan(generatedPlan);

    } catch (e) {
      console.error(e);
      setError('Não foi possível gerar o plano de treino. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section id="ai-generator" className="py-20 md:py-32 bg-black" ref={sectionRef}>
        <div className="container mx-auto px-6">
          <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              <h2 className="text-sm uppercase font-bold text-cyan-400 tracking-widest mb-2">Experimente Gratuitamente</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white">Gerador de Treino com I.A.</h3>
              <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                Dê o primeiro passo para uma vida mais forte e saudável. Se você é novo na academia, a incerteza pode ser o maior obstáculo. Deixe a I.A. criar um treino de amostra para você sentir como um plano estruturado pode transformar sua energia e motivação. Este é o começo da sua jornada.
              </p>
              <div className="mt-6 flex justify-center">
                  <img 
                    ref={imageRef}
                    src={somatotypesImageUrl} 
                    alt="Tipos de biotipos: Ectomorfo, Mesomorfo, Endomorfo" 
                    className={`w-48 h-auto cursor-pointer transition-transform duration-300 ${isImageVisible ? 'animate-pulse-on-visible' : ''}`}
                    onClick={() => setIsModalOpen(true)}
                    />
              </div>
          </div>

          <div className={`max-w-4xl mx-auto bg-gray-900/50 p-8 rounded-lg border border-gray-800 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 mb-8 items-end">
              <div>
                <label htmlFor="goal" className="block text-sm font-medium text-gray-300 mb-2">Qual seu objetivo?</label>
                <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full bg-gray-800 text-white p-3 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none">
                  <option value="build-muscle">Ganhar Músculo</option>
                  <option value="lose-weight">Perder Peso</option>
                  <option value="stamina">Aumentar Resistência</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-cyan-500 text-black font-bold py-3 px-8 rounded-lg text-lg uppercase tracking-wider hover:bg-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300">
                {loading ? 'Gerando...' : 'Gerar Treino'}
              </button>
            </form>

            {error && <p className="text-center mt-4 text-red-500">{error}</p>}
            
            {plan && (
              <div className="mt-8 border-t border-gray-800 pt-8 animate-fade-in">
                <h4 className="text-3xl font-bold text-center text-cyan-400 mb-6">{plan.planTitle}</h4>
                <div className="space-y-4">
                  {plan.exercises.map((ex, index) => (
                    <div key={index} className="bg-gray-900 p-4 rounded-lg">
                      <div className="flex justify-between items-center">
                        <h5 className="text-xl font-semibold text-white">{ex.name}</h5>
                        <p className="text-gray-300 font-mono">{ex.sets} x {ex.reps}</p>
                      </div>
                      <p className="text-gray-400 mt-2 text-sm">{ex.description}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-6 text-center italic">Aviso: Este é um plano de treino de amostra gerado por IA. Consulte um profissional antes de iniciar qualquer novo programa de exercícios.</p>
              </div>
            )}
          </div>
        </div>
        <style>{`
          @keyframes fade-in {
            0% { opacity: 0; transform: translateY(10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
          
          @keyframes pulse-on-visible {
            50% {
              transform: scale(1.05);
            }
          }
          .animate-pulse-on-visible {
            animation: pulse-on-visible 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
        `}</style>
      </section>

      {isModalOpen && (
        <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in-fast"
            onClick={() => setIsModalOpen(false)}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
             <img src={somatotypesImageUrl} alt="Tipos de biotipos em tela cheia" className="max-w-full max-h-[90vh] rounded-lg" />
             <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-white bg-black/50 rounded-full p-2 hover:bg-black/80"
              aria-label="Fechar imagem"
             >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
          </div>
          <style>{`
            @keyframes fade-in-fast {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
            .animate-fade-in-fast { animation: fade-in-fast 0.3s ease-out forwards; }
          `}</style>
        </div>
      )}
    </>
  );
};

export default WorkoutGenerator;
