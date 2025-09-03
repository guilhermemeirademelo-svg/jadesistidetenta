import React from 'react';
import Header from './Header';
// Fix: Corrected import path for icons to point to the index file within the icons directory.
import { ArrowRightIcon, AnalysisIcon, GuidanceIcon, SparkleIcon } from './icons/index';

interface LandingPageProps {
  onStart: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-slate-50/50 p-6 rounded-lg border border-slate-200 text-center flex flex-col items-center">
    <div className="bg-blue-100 text-blue-600 rounded-full p-3 mb-4 inline-flex">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{children}</p>
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in">
      <Header />
      <main className="mt-12 text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Otimize seus Atendimentos com Inteligência Artificial
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
          Este assistente de IA foi treinado para analisar casos da 2ª Promotoria de Trindade, oferecendo orientações estruturadas e consistentes para agilizar o atendimento ao cidadão.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
           <FeatureCard icon={<AnalysisIcon className="h-6 w-6" />} title="Análise Rápida">
            Cole a descrição do atendimento e receba uma análise instantânea do caso, identificando interessados, assunto e área de atuação.
          </FeatureCard>
          <FeatureCard icon={<GuidanceIcon className="h-6 w-6" />} title="Orientação Padronizada">
            A IA fornece um plano de ação claro, com os próximos passos, documentos necessários e esclarecimentos para o cidadão.
          </FeatureCard>
          <FeatureCard icon={<SparkleIcon className="h-6 w-6" />} title="Consistência e Eficiência">
            Garanta que todos os atendimentos sigam um padrão de excelência, reduzindo o tempo de resposta e melhorando a qualidade do serviço.
          </FeatureCard>
        </div>

        <div className="mt-16">
          <button
            onClick={onStart}
            className="px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center gap-3 mx-auto"
          >
            Acessar o Assistente
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </main>
    </div>
  );
};

// Animation style for fade-in
const style = document.createElement('style');
if (!document.querySelector('#custom-animations')) {
  style.id = 'custom-animations';
  style.innerHTML = `
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fade-in 0.6s ease-out forwards;
    }
  `;
  document.head.appendChild(style);
}

export default LandingPage;