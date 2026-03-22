import React, { useState } from 'react';
import { Package, Layers, Calculator, ArrowRight, Box, Info, Shield, Zap, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResultadoCubagem {
  alturaBase: number;
  paredesComAlturaExtra: number;
  paredesComAlturaBase: number;
  caixasAvulsas: number;
  total: number;
  horiz: number;
  prof: number;
}

export default function App() {
  const [totalCaixas, setTotalCaixas] = useState<string>('');
  const [horizontal, setHorizontal] = useState<string>('');
  const [profundidade, setProfundidade] = useState<string>('');
  const [resultado, setResultado] = useState<ResultadoCubagem | null>(null);

  const calcular = (e: React.FormEvent) => {
    e.preventDefault();
    
    const total = parseInt(totalCaixas);
    const horiz = parseInt(horizontal);
    const prof = parseInt(profundidade);

    if (isNaN(total) || isNaN(horiz) || isNaN(prof) || total <= 0 || horiz <= 0 || prof <= 0) {
      return;
    }

    const caixasPorCamada = horiz * prof;
    const alturaBase = Math.floor(total / caixasPorCamada);
    const sobraCaixas = total % caixasPorCamada;

    const paredesComAlturaExtra = Math.floor(sobraCaixas / horiz);
    const caixasAvulsas = sobraCaixas % horiz;
    const paredesComAlturaBase = prof - paredesComAlturaExtra;

    setResultado({
      alturaBase,
      paredesComAlturaExtra,
      paredesComAlturaBase,
      caixasAvulsas,
      total,
      horiz,
      prof
    });
  };

  const limpar = () => {
    setTotalCaixas('');
    setHorizontal('');
    setProfundidade('');
    setResultado(null);
  };

  return (
    <div className="min-h-screen text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-100 p-1 sm:p-2 md:p-8 flex flex-col items-center">
      
      {/* Logo Area */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2 md:mb-8 mt-1 md:mt-4 flex flex-col items-center w-full max-w-4xl"
      >
        <div className="relative h-14 md:h-32 flex items-center justify-center mb-1 md:mb-4 w-full">
          <img 
            src="/logo.png" 
            alt="Jefferson Augusto Logo" 
            className="h-full object-contain drop-shadow-[0_0_15px_rgba(0,255,255,0.3)] z-10 relative"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const fallback = document.getElementById('logo-fallback');
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          
          <div id="logo-fallback" className="hidden flex-col items-center z-10 relative" style={{ display: 'none' }}>
            <div className="flex items-center gap-1 md:gap-2 text-cyan-400 mb-0.5 md:mb-1">
              <Shield className="w-5 h-5 md:w-8 md:h-8" />
              <span className="text-xl md:text-3xl font-black tracking-tighter">JA</span>
            </div>
            <h1 className="text-lg md:text-2xl font-bold tracking-widest text-slate-100 uppercase" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
              Jefferson
            </h1>
            <h2 className="text-[8px] md:text-sm font-medium tracking-[0.3em] text-slate-400 uppercase">
              Augusto
            </h2>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/20 to-transparent rounded-full blur-2xl md:blur-3xl w-24 h-24 md:w-64 md:h-64 mx-auto top-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="h-px w-full max-w-xs md:max-w-md bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        <p className="mt-1 md:mt-4 text-cyan-400/80 text-[8px] md:text-sm tracking-[0.2em] uppercase font-mono flex items-center gap-1.5 md:gap-2">
          <Crosshair className="w-3 h-3 md:w-4 md:h-4" />
          Calculadora de Cubagem 2026
        </p>
      </motion.div>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-2 md:gap-8">
        
        {/* Input Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel rounded-2xl overflow-hidden relative h-full">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
            
            <div className="p-2 md:p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <h2 className="text-xs md:text-sm font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Calculator className="w-3 h-3 md:w-4 md:h-4" />
                Parâmetros
              </h2>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-cyan-500/30"></div>
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-cyan-500/30"></div>
              </div>
            </div>
            
            <form onSubmit={calcular} className="p-3 md:p-6 space-y-2 md:space-y-6">
              <div>
                <label htmlFor="totalCaixas" className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 md:mb-2">
                  Total de Caixas
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-2.5 md:pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-cyan-400 text-cyan-500/50">
                    <Package className="h-3.5 w-3.5 md:h-5 md:w-5" />
                  </div>
                  <input
                    type="number"
                    id="totalCaixas"
                    min="1"
                    required
                    value={totalCaixas}
                    onChange={(e) => setTotalCaixas(e.target.value)}
                    className="input-futuristic block w-full pl-8 md:pl-12 pr-2 md:pr-4 py-1.5 md:py-4 rounded-lg md:rounded-xl text-base md:text-2xl"
                    placeholder="0000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div>
                  <label htmlFor="horizontal" className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 md:mb-2">
                    Largura (Cx)
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-2.5 md:pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-cyan-400 text-cyan-500/50">
                      <ArrowRight className="h-3.5 w-3.5 md:h-5 md:w-5" />
                    </div>
                    <input
                      type="number"
                      id="horizontal"
                      min="1"
                      required
                      value={horizontal}
                      onChange={(e) => setHorizontal(e.target.value)}
                      className="input-futuristic block w-full pl-8 md:pl-12 pr-2 md:pr-4 py-1.5 md:py-4 rounded-lg md:rounded-xl text-base md:text-2xl"
                      placeholder="00"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="profundidade" className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 md:mb-2">
                    Paredes (Vãos)
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-2.5 md:pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-cyan-400 text-cyan-500/50">
                      <Layers className="h-3.5 w-3.5 md:h-5 md:w-5" />
                    </div>
                    <input
                      type="number"
                      id="profundidade"
                      min="1"
                      required
                      value={profundidade}
                      onChange={(e) => setProfundidade(e.target.value)}
                      className="input-futuristic block w-full pl-8 md:pl-12 pr-2 md:pr-4 py-1.5 md:py-4 rounded-lg md:rounded-xl text-base md:text-2xl"
                      placeholder="00"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-1 md:pt-4 flex gap-2 md:gap-4">
                <button
                  type="button"
                  onClick={limpar}
                  className="flex-1 py-2 md:py-4 px-2 md:px-4 bg-transparent border border-cyan-500/30 text-cyan-400 font-bold uppercase tracking-wider text-[10px] md:text-sm rounded-lg md:rounded-xl hover:bg-cyan-500/10 transition-colors active:scale-[0.98]"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="btn-cyber flex-[2] py-2 md:py-4 px-2 md:px-4 rounded-lg md:rounded-xl text-[10px] md:text-base"
                >
                  Processar
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Output Section */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!resultado ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full glass-panel rounded-2xl border border-white/5 flex flex-col items-center justify-center p-4 md:p-12 text-center min-h-[120px] md:min-h-[400px]"
              >
                <Zap className="w-8 h-8 md:w-16 md:h-16 text-cyan-500/20 mb-2 md:mb-6" />
                <p className="text-slate-500 font-mono text-[10px] md:text-base uppercase tracking-widest">Aguardando dados...</p>
                <div className="mt-2 md:mt-8 flex gap-1.5 md:gap-2">
                  <div className="w-1 h-1 bg-cyan-500/30 rounded-full animate-ping" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1 h-1 bg-cyan-500/30 rounded-full animate-ping" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1 h-1 bg-cyan-500/30 rounded-full animate-ping" style={{ animationDelay: '300ms' }}></div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                className="glass-panel rounded-2xl overflow-hidden relative h-full flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-500"></div>
                
                <div className="p-2 md:p-6 border-b border-white/5 bg-emerald-500/5 flex items-center justify-between">
                  <h2 className="text-xs md:text-sm font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <Box className="w-3 h-3 md:w-4 md:h-4" />
                    Plano de Carga
                  </h2>
                  <span className="text-[10px] md:text-xs font-mono text-emerald-500/70 border border-emerald-500/30 px-1.5 md:px-2 py-0.5 md:py-1 rounded bg-emerald-500/10">STATUS: OK</span>
                </div>
                
                <div className="p-2 md:p-6 flex-1 flex flex-col gap-2 md:gap-6">
                  {/* Resumo */}
                  <div className="grid grid-cols-2 gap-2 md:gap-4">
                    <div className="bg-black/40 rounded-lg md:rounded-xl p-2 md:p-5 border border-white/5 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <p className="text-[10px] md:text-xs text-cyan-500/70 font-bold uppercase tracking-widest mb-1 md:mb-2">Altura Base</p>
                      <div className="flex items-baseline gap-1 md:gap-2">
                        <p className="text-2xl md:text-5xl font-mono font-light text-cyan-400 neon-text">
                          {resultado.alturaBase}
                        </p>
                        <span className="text-xs md:text-sm text-slate-500 font-mono uppercase">cx</span>
                      </div>
                    </div>
                    <div className="bg-black/40 rounded-lg md:rounded-xl p-2 md:p-5 border border-white/5 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <p className="text-[10px] md:text-xs text-blue-500/70 font-bold uppercase tracking-widest mb-1 md:mb-2">Total Paredes</p>
                      <div className="flex items-baseline gap-1 md:gap-2">
                        <p className="text-2xl md:text-5xl font-mono font-light text-blue-400 neon-text">
                          {resultado.prof}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Distribuição */}
                  <div className="flex-1 bg-black/20 rounded-lg md:rounded-xl border border-white/5 p-2 md:p-5">
                    <h3 className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-4 flex items-center gap-2">
                      <Layers className="w-3 h-3 md:w-4 md:h-4 text-cyan-500" />
                      Mapeamento de Paredes
                    </h3>
                    
                    <div className="space-y-1.5 md:space-y-3">
                      {resultado.paredesComAlturaExtra > 0 && (
                        <div className="flex items-center justify-between p-2 md:p-4 rounded-lg md:rounded-xl bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-500/20">
                          <div className="flex items-center gap-2 md:gap-4">
                            <div className="w-6 h-6 md:w-10 md:h-10 rounded md:rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono font-bold text-sm md:text-lg border border-cyan-500/30 neon-border shrink-0">
                              {resultado.paredesComAlturaExtra}
                            </div>
                            <div>
                              <p className="text-[10px] md:text-sm font-bold text-slate-200 uppercase tracking-wider">Paredes com:</p>
                              <p className="text-[8px] md:text-xs text-cyan-400/70 font-mono mt-0.5 md:mt-1">{resultado.alturaBase + 1} de alta</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-base md:text-xl font-mono text-cyan-400 neon-text">
                              {resultado.paredesComAlturaExtra * resultado.horiz * (resultado.alturaBase + 1)}
                            </p>
                            <p className="text-[8px] md:text-[10px] text-slate-500 uppercase tracking-widest">Total Cx</p>
                          </div>
                        </div>
                      )}

                      {resultado.paredesComAlturaBase > 0 && (
                        <div className="flex items-center justify-between p-2 md:p-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10">
                          <div className="flex items-center gap-2 md:gap-4">
                            <div className="w-6 h-6 md:w-10 md:h-10 rounded md:rounded-lg bg-white/5 text-slate-300 flex items-center justify-center font-mono font-bold text-sm md:text-lg border border-white/10 shrink-0">
                              {resultado.paredesComAlturaBase}
                            </div>
                            <div>
                              <p className="text-[10px] md:text-sm font-bold text-slate-300 uppercase tracking-wider">Paredes com:</p>
                              <p className="text-[8px] md:text-xs text-slate-500 font-mono mt-0.5 md:mt-1">{resultado.alturaBase} de alta</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-base md:text-xl font-mono text-slate-300">
                              {resultado.paredesComAlturaBase * resultado.horiz * resultado.alturaBase}
                            </p>
                            <p className="text-[8px] md:text-[10px] text-slate-500 uppercase tracking-widest">Total Cx</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sobras */}
                  {resultado.caixasAvulsas > 0 && (
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg md:rounded-xl p-2 md:p-4 flex items-start gap-2 md:gap-4">
                      <div className="p-1 md:p-2 bg-amber-500/20 rounded md:rounded-lg shrink-0">
                        <Info className="w-3.5 h-3.5 md:w-5 md:h-5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs font-bold text-amber-400 uppercase tracking-widest mb-0 md:mb-1">Alerta de Sobra</p>
                        <p className="text-[10px] md:text-sm text-amber-200/70">
                          Restam <strong className="text-amber-400 font-mono text-sm md:text-lg mx-1">{resultado.caixasAvulsas}</strong> caixa(s) avulsa(s) que não completam uma fileira na largura.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
