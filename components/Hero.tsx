import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-sm text-brand-300 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Nova Versão 2.0 Disponível
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Escale seu negócio com <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-300 to-blue-400">
              Inteligência Digital
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A plataforma completa para transformar visitantes em clientes fiéis. 
            Sem código, sem complexidade, apenas resultados mensuráveis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="w-full sm:w-auto group">
              Começar Gratuitamente
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
              <PlayCircle className="h-5 w-5" />
              Ver Demonstração
            </Button>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand-500" />
              <span>Sem cartão de crédito</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand-500" />
              <span>14 dias de teste grátis</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand-500" />
              <span>Cancelamento a qualquer momento</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Image/Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 relative mx-auto max-w-5xl"
        >
          <div className="rounded-xl bg-slate-900/50 border border-slate-800 p-2 backdrop-blur-sm shadow-2xl">
             <div className="rounded-lg overflow-hidden relative aspect-[16/9] bg-slate-950">
                <img 
                  src="https://picsum.photos/1200/675?grayscale&blur=2" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover opacity-50 hover:opacity-75 transition-opacity duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <p className="text-slate-500 font-mono text-sm">Interactive Dashboard Preview</p>
                </div>
             </div>
          </div>
          {/* Decorative floating elements */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-500/20 rounded-full blur-xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-700" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;