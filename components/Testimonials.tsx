import React from 'react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    name: "Ricardo Silva",
    role: "CTO",
    company: "TechFlow",
    content: "Implementar o Nexus foi a melhor decisão do ano. Nossa conversão aumentou 40% em menos de um mês.",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Ana Costa",
    role: "Diretora de Marketing",
    company: "StartUp One",
    content: "A interface é incrivelmente intuitiva. Minha equipe começou a usar no primeiro dia sem precisar de treinamento.",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Pedro Santos",
    role: "Fundador",
    company: "E-comm X",
    content: "O suporte é fenomenal e as ferramentas de análise me dão insights que eu nem sabia que precisava.",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-900/30 border-y border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Aprovado por líderes da indústria
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Junte-se a milhares de empresas que já transformaram seus resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl relative">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full border-2 border-brand-500/20"
                />
                <div>
                  <h4 className="text-white font-medium">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.role}, {item.company}</p>
                </div>
              </div>
              <p className="text-slate-300 italic">"{item.content}"</p>
              
              {/* Quote icon decoration */}
              <div className="absolute top-6 right-6 text-slate-800 text-6xl font-serif leading-none opacity-50 select-none">
                "
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;