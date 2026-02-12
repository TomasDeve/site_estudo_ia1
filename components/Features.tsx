import React from 'react';
import { BarChart3, Shield, Zap, Globe, Users, Smartphone } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "Análise em Tempo Real",
    description: "Monitore cada clique, conversão e venda no momento em que acontecem.",
    icon: BarChart3
  },
  {
    title: "Segurança de Ponta",
    description: "Seus dados e de seus clientes protegidos com criptografia de nível bancário.",
    icon: Shield
  },
  {
    title: "Performance Extrema",
    description: "Carregamento instantâneo para garantir a melhor experiência do usuário.",
    icon: Zap
  },
  {
    title: "Alcance Global",
    description: "Infraestrutura distribuída para atender clientes em qualquer lugar do mundo.",
    icon: Globe
  },
  {
    title: "Colaboração em Time",
    description: "Ferramentas integradas para sua equipe trabalhar em sintonia perfeita.",
    icon: Users
  },
  {
    title: "Mobile First",
    description: "Interface perfeitamente adaptada para todos os dispositivos móveis.",
    icon: Smartphone
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-950 relative">
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-3">Recursos Poderosos</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Tudo que você precisa para crescer
          </h3>
          <p className="text-slate-400 text-lg">
            Nossa plataforma foi desenhada meticulosamente para eliminar fricção e maximizar seus resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-brand-500/50 hover:bg-slate-900/60 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-brand-500/10 rounded-full blur-2xl group-hover:bg-brand-500/20 transition-all duration-500" />
              
              <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ring-1 ring-slate-700 group-hover:ring-brand-500/50">
                <feature.icon className="w-6 h-6 text-brand-400" />
              </div>
              
              <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-brand-300 transition-colors">
                {feature.title}
              </h4>
              <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;