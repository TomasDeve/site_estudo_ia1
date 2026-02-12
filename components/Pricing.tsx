import React from 'react';
import { Check, Star } from 'lucide-react';
import Button from './Button';
import { PricingTier } from '../types';

const tiers: PricingTier[] = [
  {
    name: "Starter",
    price: "R$ 97",
    description: "Perfeito para quem está começando.",
    features: [
      "Até 5.000 visitantes/mês",
      "Análise básica",
      "1 Usuário",
      "Suporte por Email"
    ]
  },
  {
    name: "Pro",
    price: "R$ 197",
    description: "Para empresas em crescimento acelerado.",
    recommended: true,
    features: [
      "Até 50.000 visitantes/mês",
      "Análise avançada & Heatmaps",
      "5 Usuários",
      "Suporte Prioritário",
      "Testes A/B Ilimitados"
    ]
  },
  {
    name: "Enterprise",
    price: "Consulte",
    description: "Soluções customizadas para grandes operações.",
    features: [
      "Tráfego ilimitado",
      "API Dedicada",
      "Usuários Ilimitados",
      "Gerente de Conta Dedicado",
      "SLA 99.9%"
    ]
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Planos transparentes
          </h2>
          <p className="text-slate-400 text-lg">
            Escolha o plano ideal para o seu momento. Sem taxas ocultas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 flex flex-col ${
                tier.recommended 
                  ? 'bg-slate-900 border-2 border-brand-500 shadow-2xl shadow-brand-900/30 scale-105 z-10' 
                  : 'bg-slate-950 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                  <Star size={14} fill="currentColor" />
                  Mais Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  {tier.price !== 'Consulte' && <span className="text-slate-500">/mês</span>}
                </div>
                <p className="text-slate-400 mt-4 text-sm">{tier.description}</p>
              </div>

              <div className="flex-grow space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`p-1 rounded-full ${tier.recommended ? 'bg-brand-500/20 text-brand-400' : 'bg-slate-800 text-slate-400'}`}>
                      <Check size={14} />
                    </div>
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={tier.recommended ? 'primary' : 'outline'} 
                className="w-full"
              >
                Selecionar Plano
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;