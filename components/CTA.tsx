import React from 'react';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-brand-600 to-blue-700 rounded-3xl p-8 md:p-16 text-center shadow-2xl shadow-brand-900/50 border border-white/10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para revolucionar seu negócio?
          </h2>
          <p className="text-brand-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Junte-se a mais de 10.000 empresas que estão crescendo com o Nexus.
            Teste grátis por 14 dias.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-brand-700 hover:bg-slate-100 shadow-xl w-full sm:w-auto">
              Começar Agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-brand-200 text-sm mt-4 sm:mt-0 sm:ml-4">
              Sem compromisso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;