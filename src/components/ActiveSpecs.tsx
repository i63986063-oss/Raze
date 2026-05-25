import React, { useState } from 'react';
import { Wind, Shield, Droplets, User, CheckCircle2, Award } from 'lucide-react';

export default function ActiveSpecs() {
  const [activeTab, setActiveTab] = useState<'winterSpecs' | 'copaSpecs' | 'sustainableSpecs'>('winterSpecs');

  const specs = {
    winterSpecs: [
      {
        title: "Gola Protetora Térmica",
        desc: "Uma gola estruturada anatômica isolada que mantém o vento gelado longe da garganta, prevenindo choque térmico durante corridas na neblina.",
        detail: "99% Proteção de Vias"
      },
      {
        title: "Furo ergonômico para dedão",
        desc: "Costura de fixação de punho. Garante que os braços fiquem totalmente esticados e confortáveis durante exercícios de corrida ou barras.",
        detail: "Sem Escorregar"
      },
      {
        title: "Bolso Inteligente Integrado",
        desc: "Injetado com corte a laser nas laterais da legging e calças, ideal para segurar smartphones de telas grandes sem causar atritos e movimentos indesejados.",
        detail: "Segurança Total"
      },
      {
        title: "Kit Scrunchie Premium",
        desc: "Todas as nossas blusas acompanham um elástico de cabelo combinando no mesmo tom e material, reduzindo pontas duplas no cabelo ao prender durante o suor.",
        detail: "Incluso e Exclusivo"
      }
    ],
    copaSpecs: [
      {
        title: "Copa Tech Premium Lycra",
        desc: "Fibras leves desenhadas para dias de altas comemorações ou treinos sob sol intenso. O padrão tridimensional drena o suor com velocidade sob calor.",
        detail: "Drenagem Instantânea"
      },
      {
        title: "Alta Sustentação Dupla",
        desc: "Nosso top de Copa foi testado para treinos de altíssimo impacto (Crossfit e Corridas de tirada rápida), segurando com máxima estabilidade.",
        detail: "Bojo Removível"
      },
      {
        title: "Estampa Relâmpago 3D",
        desc: "Utiliza pigmentos especiais que criam um efeito tridimensional reflexivo sob holofotes de estádio ou iluminação urbana noturna.",
        detail: "Destaque Visual"
      },
      {
        title: "Corte Modelador Anatômico",
        desc: "Cintura alta com compressão ideal que valoriza a modelagem natural do abdômen sem causar desconforto respiratório.",
        detail: "Segurança Corporal"
      }
    ],
    sustainableSpecs: [
      {
        title: "Poliamida Biodegradável",
        desc: "Nossas matérias-primas se decompõem em menos de 3 anos quando descartadas corretamente em aterros, ao contrário das poliamidas comuns que levam décadas.",
        detail: "Amigo do Planeta"
      },
      {
        title: "Pigmentação de Água Reutilizável",
        desc: "O processo de infusão de cor reduz o consumo hídrico em 85% e todo o efluente gerado é purificado por osmose reversa antes de voltar à bacia.",
        detail: "Sem Desperdício"
      },
      {
        title: "Fios Anti-Olor Permanentes",
        desc: "Acabamento de íons de prata na fibra sintética que bloqueia a multiplicação das bactérias do suor, evitando odores desagradáveis permanentes.",
        detail: "Sem Odor Desfortável"
      },
      {
        title: "Livre de Metais Pesados",
        desc: "Todos os fechos, zíperes e etiquetas passam por testes rigorosos estritos de alergia dermatológica e possuem certificado internacional.",
        detail: "Dermatologicamente Seguro"
      }
    ]
  };

  return (
    <section className="bg-zinc-950 py-20 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-bold text-[#E4FF00] tracking-[0.2em] uppercase mb-3">Engenharia de Vestuário</h2>
          <p className="text-2xl sm:text-3xl font-black italic text-white uppercase tracking-tight">
            DETALHES TÉCNICOS QUE FAZEM A DIFERENÇA
          </p>
          <p className="text-xs text-zinc-500 mt-2">Clique nas categorias abaixo para analisar a fundo cada detalhe de costura de nossas peças.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center flex-wrap gap-2 max-w-2xl mx-auto mb-12">
          <button
            onClick={() => setActiveTab('winterSpecs')}
            className={`cursor-pointer px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
              activeTab === 'winterSpecs'
                ? 'bg-[#E4FF00] text-black border-[#E4FF00] shadow-lg shadow-[#E4FF00]/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            Coleção Inverno
          </button>
          <button
            onClick={() => setActiveTab('copaSpecs')}
            className={`cursor-pointer px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
              activeTab === 'copaSpecs'
                ? 'bg-[#E4FF00] text-black border-[#E4FF00] shadow-lg shadow-[#E4FF00]/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            Série Especial Copa
          </button>
          <button
            onClick={() => setActiveTab('sustainableSpecs')}
            className={`cursor-pointer px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
              activeTab === 'sustainableSpecs'
                ? 'bg-[#E4FF00] text-black border-[#E4FF00] shadow-lg shadow-[#E4FF00]/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            Tecnologia EcoShield
          </button>
        </div>

        {/* Grid Display of Specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs[activeTab].map((item, index) => (
            <div 
              key={index}
              className="group bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 transition-all hover:border-zinc-800 hover:bg-zinc-900/60"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#E4FF00]/10 flex items-center justify-center text-[#E4FF00] font-bold text-xs select-none">
                  0{index + 1}
                </div>
                <span className="text-[10px] font-mono text-[#E4FF00] bg-[#E4FF00]/5 border border-[#E4FF00]/10 px-2.5 py-1 rounded-full uppercase font-bold">
                  {item.detail}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 group-hover:text-[#E4FF00] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-14 p-6 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-850 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#E4FF00] flex items-center justify-center text-black shrink-0">
              <Award size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Certificado de Qualidade Internacional</h4>
              <p className="text-xs text-zinc-500 mt-0.5">Nossos tecidos possuem certificação mundial Oeko-Tex Standard 100 de segurança dermatológica.</p>
            </div>
          </div>
          <div className="text-xs font-mono font-bold text-zinc-400 bg-zinc-950 px-4 py-2 rounded-xl border border-zinc-905">
            REFAZENDO PADRÕES • RAZE COPA
          </div>
        </div>
      </div>
    </section>
  );
}
