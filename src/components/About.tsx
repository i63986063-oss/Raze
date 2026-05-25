import React from 'react';
import { Target, Award, Users, RefreshCw, Sparkles, ChevronRight } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '+15.000', label: 'Atletas Superando Limites', icon: <Users className="text-[#E4FF00]" size={20} /> },
    { value: '100%', label: 'Tecnologia Têxtil Nacional', icon: <Award className="text-[#E4FF00]" size={20} /> },
    { value: '4.9 / 5', label: 'Avaliações de Clientes', icon: <Sparkles className="text-[#E4FF00]" size={20} /> },
    { value: 'Troca-Grátis', label: 'Primeira Devolução Segura', icon: <RefreshCw className="text-[#E4FF00]" size={20} /> },
  ];

  return (
    <section id="sobre" className="bg-zinc-950 py-24 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-[#E4FF00] tracking-[0.2em] uppercase mb-3">Nossa Origem e DNA</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-black italic text-white uppercase tracking-tight">
            NASCIDA DO MOVIMENTO, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-[#E4FF00]">FORJADA PARA EXCELÊNCIA.</span>
          </p>
          <div className="w-16 h-1 bg-[#E4FF00] mx-auto mt-6" />
        </div>

        {/* Story Grid & Technical visual illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Main narrative block */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-extrabold italic text-white uppercase tracking-tight">
              O PROPÓSITO DO VERDADEIRO ATLETA
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              A <strong className="text-white">RAZE</strong> não é apenas uma grife de roupas de ginástica. Nós somos engenharia esportiva de alto nível. Nascemos sob o conceito de que cada costura, cada fibra e cada modelo servem a um único propósito: <span className="text-[#E4FF00] font-semibold">eliminar barreiras mecânicas e fisiológicas</span> entre você e o seu melhor tempo, seu melhor peso e seu melhor desempenho.
            </p>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Inspirados pela energia explosiva de um relâmpago, criamos conjuntos que funcionam como uma segunda pele inteligente. Nossos fios termo-ativos dão suporte muscular, reduzem o cansaço e aceleram a drenagem do suor. É tecnologia de nível olímpico adaptada para todos os atletas, profissionais e amadores.
            </p>

            {/* List with icons */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center shrink-0">
                  <Target className="text-[#E4FF00]" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Ergonomia Avançada</h4>
                  <p className="text-xs text-zinc-500 mt-1">Costuras planas flat-seam que eliminam o atrito na pele.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center shrink-0">
                  <Award className="text-[#E4FF00]" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Filtro UV50+ Real</h4>
                  <p className="text-xs text-zinc-500 mt-1">Proteção celular garantida na fibra para os treinos de sol.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical decorative showcase (3D feel bento layout) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#E4FF00]/20 to-green-500/10 blur-xl opacity-30" />
            
            <div className="relative bg-zinc-900/40 border border-zinc-800/80 p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#E4FF00] animate-ping" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#E4FF00]">Tecnologia RAZE Shield</span>
              </div>

              <h4 className="text-lg font-black text-white italic uppercase tracking-tight">O Ciclo Dinâmico de Superação</h4>
              
              <div className="space-y-4">
                <div className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-900">
                  <span className="text-xs font-bold text-[#E4FF00]">Fase 01 • Absorção e Canais Dry</span>
                  <p className="text-xs text-zinc-400 mt-1">Nossa fibra canaliza o calor liberado pelos músculos e drena o suor instantaneamente por microvias de alta velocidade.</p>
                </div>

                <div className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-900">
                  <span className="text-xs font-bold text-white">Fase 02 • Compressão Reativa</span>
                  <p className="text-xs text-zinc-400 mt-1">O tecido envolve os grupos musculares principais diminuindo a vibração pós-impacto, prevenindo dores musculares tardias.</p>
                </div>

                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-850">
                  <span className="text-xs font-bold text-[#E4FF00]">Fase 03 • Edição Copa do Mundo</span>
                  <p className="text-xs text-zinc-400 mt-1">As cores e estampas foram desenvolvidas com pigmentos importados que resistem a centenas de lavagens sem desbotar o brilho.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-zinc-900/30 p-8 rounded-2xl border border-zinc-900/50">
          {stats.map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <div className="mx-auto w-10 h-10 rounded-full bg-zinc-900/80 border border-zinc-850 flex items-center justify-center">
                {stat.icon}
              </div>
              <p className="text-2xl sm:text-3xl font-black italic tracking-tighter text-white">
                {stat.value}
              </p>
              <p className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
