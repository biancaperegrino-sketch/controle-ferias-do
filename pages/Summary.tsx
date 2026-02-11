import React from 'react';
import Layout from '../components/Layout';

const SummaryPage: React.FC = () => {
  return (
    <Layout>
      <div className="flex-1 py-8 overflow-y-auto custom-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in-up">
          
          {/* Employee Search Section */}
          <section className="bg-white dark:bg-surface-dark rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
            <h1 className="text-xl font-black text-gray-900 dark:text-white mb-6 tracking-tight uppercase tracking-widest text-xs opacity-60">Portal de Consulta Individual</h1>
            <div className="relative max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-icons-round text-gray-400">search</span>
              </div>
              <input 
                className="block w-full pl-12 pr-12 py-4 border border-gray-200 dark:border-gray-600 rounded-2xl leading-5 bg-white dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary sm:text-sm shadow-sm transition-all duration-300 font-medium" 
                placeholder="Buscar por nome, ID ou email..." 
                type="text" 
                defaultValue="James Richardson"
              />
              <div className="absolute inset-y-0 right-0 flex py-2 pr-3">
                <kbd className="inline-flex items-center border border-gray-200 dark:border-gray-600 rounded-xl px-2.5 text-xs font-black text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50">⌘K</kbd>
              </div>
            </div>
          </section>

          {/* Selected Employee Profile Header */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-gray-200 dark:border-gray-700/50">
            <div className="flex items-center gap-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/40 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img 
                  alt="James Richardson" 
                  className="relative h-24 w-24 rounded-3xl object-cover ring-4 ring-white dark:ring-surface-dark shadow-xl" 
                  src="https://picsum.photos/seed/richardson/200/200"
                />
                <span className="absolute -bottom-1 -right-1 block h-6 w-6 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-surface-dark shadow-sm" title="Ativo"></span>
              </div>
              <div>
                <h2 className="text-4xl font-black text-gray-900 dark:text-white leading-none tracking-tight">James Richardson</h2>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-2">
                    <span className="material-icons-round text-base text-primary/60">badge</span> 
                    <span>ID: EMP-2094</span>
                  </span>
                  <span className="hidden md:inline w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                  <span className="flex items-center gap-2">
                    <span className="material-icons-round text-base text-primary/60">work</span> 
                    Arquiteto de Software
                  </span>
                  <span className="hidden md:inline w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                  <span className="flex items-center gap-2">
                    <span className="material-icons-round text-base text-primary/60">business</span> 
                    Unidade de Engenharia
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 shadow-sm">
                Status Ativo
              </span>
              <button className="inline-flex items-center px-5 py-2.5 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-bold rounded-xl text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 transition-all">
                <span className="material-icons-round text-lg mr-2">edit</span> Editar Perfil
              </button>
            </div>
          </section>

          {/* Balance Cards Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between group hover:border-blue-500/40 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-primary dark:text-blue-400 text-3xl">account_balance_wallet</span>
                </div>
                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Inicial</span>
              </div>
              <div>
                <div className="text-4xl font-black text-gray-900 dark:text-white tabular-nums tracking-tighter">30</div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-bold">Saldo de Abertura (Dias)</p>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between group hover:border-rose-500/40 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-rose-50 dark:bg-rose-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-rose-500 dark:text-rose-400 text-3xl">remove_circle_outline</span>
                </div>
                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Usado</span>
              </div>
              <div>
                <div className="text-4xl font-black text-gray-900 dark:text-white tabular-nums tracking-tighter">12</div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-bold">Total Descontado</p>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between group hover:border-purple-500/40 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-purple-50 dark:bg-purple-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-purple-500 dark:text-purple-400 text-3xl">event_upcoming</span>
                </div>
                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Planejado</span>
              </div>
              <div>
                <div className="text-4xl font-black text-gray-900 dark:text-white tabular-nums tracking-tighter">5</div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-bold">Agendado pelo RH (Futuro)</p>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-2xl border-l-8 border-l-emerald-500 dark:border-l-emerald-400 flex flex-col justify-between relative overflow-hidden group transition-all duration-500">
              <div className="absolute right-0 top-0 w-48 h-48 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-125 duration-700"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-500/20 rounded-2xl">
                  <span className="material-icons-round text-emerald-600 dark:text-emerald-400 text-3xl">check_circle</span>
                </div>
                <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Disponível</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-gray-900 dark:text-white tabular-nums tracking-tighter drop-shadow-sm">13</span>
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Dias</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-black uppercase tracking-widest">Saldo Líquido</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-3 font-mono bg-gray-50 dark:bg-black/20 px-3 py-1 rounded-lg border border-gray-100 dark:border-white/5 inline-block">Fórmula: S(30) - U(12) - P(5)</p>
              </div>
            </div>
          </section>

          {/* Detailed Movements & Trends */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
            <div className="lg:col-span-2 bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col">
              <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30 rounded-t-2xl">
                <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">Histórico de Movimentações</h3>
                <button className="text-xs font-black uppercase tracking-widest text-primary hover:text-primary-hover transition-colors flex items-center gap-1">
                  Relatório Completo <span className="material-icons text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700/50">
                  <thead className="bg-gray-50/50 dark:bg-gray-800/50">
                    <tr>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">Tipo de Evento</th>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">Período</th>
                      <th className="px-8 py-4 text-center text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">Dias</th>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">Autoridade</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-surface-dark divide-y divide-gray-100 dark:divide-gray-700/50">
                    {[
                      { type: 'Licença Anual', sub: 'Agendado RH', dates: '20 Dez - 24 Dez', year: '2023', days: 5, status: 'Aprovado', approver: 'Sistema (RH)', color: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400', icon: 'flight' },
                      { type: 'Férias', sub: 'Dedução Saldo', dates: '10 Ago - 17 Ago', year: '2023', days: 6, status: 'Concluído', approver: 'Ricardo Silva', color: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400', icon: 'beach_access' },
                      { type: 'Férias', sub: 'Dedução Saldo', dates: '01 Mai - 08 Mai', year: '2023', days: 6, status: 'Concluído', approver: 'Ricardo Silva', color: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400', icon: 'beach_access' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-all group">
                        <td className="px-8 py-5">
                          <div className="flex items-center">
                            <div className={`flex-shrink-0 h-10 w-10 rounded-2xl ${row.color} flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm`}>
                              <span className="material-icons-round text-lg">{row.icon}</span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{row.type}</div>
                              <div className="text-[9px] text-gray-500 dark:text-gray-400 font-black uppercase tracking-widest">{row.sub}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5 whitespace-nowrap">
                          <div className="text-xs font-black text-gray-900 dark:text-gray-200">{row.dates}</div>
                          <div className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">{row.year}</div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <span className="text-sm font-black text-gray-900 dark:text-white">{row.days}</span>
                        </td>
                        <td className="px-8 py-5">
                          <span className="px-3 py-1 inline-flex text-[9px] font-black uppercase tracking-widest rounded-full bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                            {row.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400 font-bold italic">
                          {row.approver}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col p-8">
              <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight mb-2">Tendência de Acúmulo</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-10 font-medium">Flutuação do saldo disponível (últimos 6 meses).</p>
              <div className="flex-1 flex items-end space-x-3 h-48 relative border-b border-gray-200 dark:border-gray-700/50 pb-2">
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10 py-2">
                  <div className="border-t border-gray-400 dark:border-gray-600 w-full h-0"></div>
                  <div className="border-t border-gray-400 dark:border-gray-600 w-full h-0"></div>
                  <div className="border-t border-gray-400 dark:border-gray-600 w-full h-0"></div>
                  <div className="border-t border-gray-400 dark:border-gray-600 w-full h-0"></div>
                </div>
                
                {[
                  { month: 'Jun', val: 30, h: 'h-32', active: false },
                  { month: 'Jul', val: 30, h: 'h-32', active: false },
                  { month: 'Ago', val: 24, h: 'h-24', active: false },
                  { month: 'Set', val: 24, h: 'h-24', active: false },
                  { month: 'Out', val: 24, h: 'h-24', active: false },
                  { month: 'Nov', val: 18, h: 'h-16', active: true },
                ].map((bar, i) => (
                  <div key={i} className="flex flex-col items-center flex-1 group z-10">
                    <div className={`w-full rounded-xl relative ${bar.h} transition-all duration-700 ${bar.active ? 'bg-primary shadow-2xl shadow-primary/40 hover:scale-105' : 'bg-primary/5 dark:bg-primary/10 hover:bg-primary/20'}`}>
                      <div className={`absolute -top-10 left-1/2 transform -translate-x-1/2 text-[10px] font-black py-1.5 px-2.5 rounded-xl transition-all duration-300 ${bar.active ? 'opacity-100 bg-gray-900 dark:bg-white dark:text-black text-white shadow-xl scale-110' : 'opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 bg-gray-900 dark:bg-gray-700 text-white shadow-lg'}`}>
                        {bar.val}
                      </div>
                    </div>
                    <span className={`text-[9px] mt-4 font-black uppercase tracking-widest ${bar.active ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}>{bar.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SummaryPage;