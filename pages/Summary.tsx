
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { INITIAL_EMPLOYEES } from '../constants';

const SummaryPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('James Richardson');
  const [showResults, setShowResults] = useState(false);

  // Mock de dados para os cards (baseado na regra de ouro)
  const stats = {
    saldoInicial: 30,
    totalDescontado: 12,
    agendadasRH: 5,
    get saldoAtual() {
      // Regra de Ouro: Saldo Inicial - Descontos - Agendadas
      // Nota: Ajustado para lógica de "Saldo Restante" que é o padrão de RH
      return this.saldoInicial - this.totalDescontado - this.agendadasRH;
    }
  };

  return (
    <Layout>
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-border-dark px-8 py-5 flex items-center justify-between shadow-lg shadow-black/5">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Consulta Individual</h1>
          <p className="text-sm text-text-muted mt-0.5">Analise o saldo e histórico detalhado por colaborador.</p>
        </div>
      </header>

      <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in-up">
          
          {/* Seletor de Colaborador */}
          <section className="bg-surface-dark border border-border-dark rounded-2xl p-6 shadow-xl relative group">
            <h2 className="text-xs font-black text-primary uppercase tracking-widest mb-4">Selecionar Colaborador</h2>
            <div className="relative max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-icons-round text-slate-500">search</span>
              </div>
              <input 
                className="block w-full pl-12 pr-12 py-3.5 border border-border-dark rounded-xl bg-background-dark text-white placeholder-slate-600 focus:ring-2 focus:ring-primary outline-none transition-all" 
                placeholder="Busque por nome, ID ou unidade..." 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
              />
              {showResults && (
                <div className="absolute z-30 mt-2 w-full bg-surface-dark border border-border-dark rounded-xl shadow-2xl overflow-hidden animate-fade-in-up">
                  {INITIAL_EMPLOYEES.map(emp => (
                    <div 
                      key={emp.id}
                      onClick={() => {
                        setSearchQuery(emp.name);
                        setShowResults(false);
                      }}
                      className="px-4 py-3 hover:bg-primary/10 flex items-center gap-3 cursor-pointer transition-colors border-b border-border-dark/50 last:border-0"
                    >
                      <img src={emp.avatar} className="w-8 h-8 rounded-lg object-cover" alt={emp.name} />
                      <div>
                        <p className="text-sm font-bold text-white">{emp.name}</p>
                        <p className="text-[10px] text-slate-500 font-black uppercase">{emp.role} • {emp.unit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Perfil do Colaborador Selecionado */}
          <section className="flex flex-col md:flex-row items-center justify-between gap-6 pb-2">
            <div className="flex items-center gap-6">
              <div className="relative">
                <img 
                  alt="James Richardson" 
                  className="h-24 w-24 rounded-3xl object-cover ring-4 ring-primary/20 shadow-2xl shadow-primary/10" 
                  src="https://picsum.photos/seed/james/200/200"
                />
                <span className="absolute -bottom-1 -right-1 block h-6 w-6 rounded-full bg-emerald-500 ring-4 ring-surface-dark" title="Ativo"></span>
              </div>
              <div>
                <h2 className="text-3xl font-black text-white leading-tight">James Richardson</h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px] font-black uppercase tracking-widest text-slate-500">
                  <span className="flex items-center gap-1.5"><span className="material-icons-round text-sm">badge</span> EMP-2094</span>
                  <span className="text-slate-700">|</span>
                  <span className="flex items-center gap-1.5"><span className="material-icons-round text-sm">work</span> Software Architect</span>
                  <span className="text-slate-700">|</span>
                  <span className="flex items-center gap-1.5"><span className="material-icons-round text-sm">business</span> Unidade Engenharia</span>
                </div>
              </div>
            </div>
            <button className="px-6 py-2.5 bg-surface-dark border border-border-dark rounded-xl text-sm font-bold text-slate-300 hover:text-white hover:bg-surface-hover transition-all flex items-center gap-2">
              <span className="material-icons-round text-lg">history_edu</span>
              Gerar Espelho de Férias
            </button>
          </section>

          {/* Cards de Saldo (Regra de Ouro) */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface-dark rounded-2xl p-6 shadow-lg border border-border-dark flex flex-col justify-between group hover:border-primary/40 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <span className="material-icons-round text-3xl">account_balance_wallet</span>
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Abertura</span>
              </div>
              <div>
                <div className="text-4xl font-black text-white tabular-nums tracking-tighter">{stats.saldoInicial}</div>
                <p className="text-sm text-slate-400 mt-1 font-bold">Saldo Inicial (Dias)</p>
              </div>
            </div>

            <div className="bg-surface-dark rounded-2xl p-6 shadow-lg border border-border-dark flex flex-col justify-between group hover:border-rose-500/40 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-400">
                  <span className="material-icons-round text-3xl">history</span>
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Usufruído</span>
              </div>
              <div>
                <div className="text-4xl font-black text-white tabular-nums tracking-tighter">{stats.totalDescontado}</div>
                <p className="text-sm text-slate-400 mt-1 font-bold">Total Descontado</p>
              </div>
            </div>

            <div className="bg-surface-dark rounded-2xl p-6 shadow-lg border border-border-dark flex flex-col justify-between group hover:border-indigo-500/40 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                  <span className="material-icons-round text-3xl">event_note</span>
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Agendado</span>
              </div>
              <div>
                <div className="text-4xl font-black text-white tabular-nums tracking-tighter">{stats.agendadasRH}</div>
                <p className="text-sm text-slate-400 mt-1 font-bold">Férias Agendadas no RH</p>
              </div>
            </div>

            <div className="bg-primary/5 rounded-2xl p-6 shadow-2xl border-l-8 border-l-primary flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-primary/20 rounded-2xl text-primary">
                  <span className="material-icons-round text-3xl">check_circle</span>
                </div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">Líquido</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-white tabular-nums tracking-tighter">{stats.saldoAtual}</span>
                  <span className="text-sm font-black text-primary uppercase tracking-wider">Dias</span>
                </div>
                <p className="text-sm text-slate-300 mt-1 font-black uppercase tracking-widest">Saldo Atual</p>
                <p className="text-[9px] text-slate-500 mt-3 font-mono bg-black/20 px-3 py-1 rounded-lg border border-white/5 inline-block">
                  Cálculo: {stats.saldoInicial} (Base) - {stats.totalDescontado} (Gozado) - {stats.agendadasRH} (Agendado)
                </p>
              </div>
            </div>
          </section>

          {/* Histórico Detalhado */}
          <section className="bg-surface-dark rounded-2xl shadow-xl border border-border-dark overflow-hidden pb-8">
            <div className="px-8 py-6 border-b border-border-dark flex justify-between items-center bg-slate-900/30">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Histórico de Movimentações</h3>
                <p className="text-sm text-slate-500 mt-1">Detalhamento de todos os eventos que impactam o saldo.</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2.5 text-slate-500 hover:text-white border border-border-dark rounded-xl transition-all"><span className="material-icons">filter_list</span></button>
                <button className="p-2.5 text-slate-500 hover:text-white border border-border-dark rounded-xl transition-all"><span className="material-icons">print</span></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-background-dark/50 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-border-dark">
                  <tr>
                    <th className="px-8 py-4">Tipo de Evento</th>
                    <th className="px-8 py-4">Período / Referência</th>
                    <th className="px-8 py-4 text-center">Dias Impactados</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Autoridade / Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark/40">
                  {[
                    { type: 'Férias Anuais', sub: 'Usufruído', period: '10 Ago - 17 Ago, 2023', days: -6, status: 'Concluído', auth: 'Ricardo Silva (RH)', icon: 'beach_access', color: 'text-rose-400' },
                    { type: 'Férias Anuais', sub: 'Usufruído', period: '01 Mai - 08 Mai, 2023', days: -6, status: 'Concluído', auth: 'Ricardo Silva (RH)', icon: 'beach_access', color: 'text-rose-400' },
                    { type: 'Agendamento RH', sub: 'Agendado Futuro', period: '20 Dez - 24 Dez, 2023', days: -5, status: 'Confirmado', auth: 'Processo Automático', icon: 'event_available', color: 'text-indigo-400' },
                    { type: 'Aquisição Período', sub: 'Crédito Inicial', period: 'Ciclo 2022/2023', days: +30, status: 'Auditado', auth: 'Sistema Central', icon: 'add_task', color: 'text-emerald-400' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-primary/5 transition-all group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-slate-800 rounded-xl group-hover:scale-110 transition-transform">
                            <span className="material-icons-round text-lg text-primary">{row.icon}</span>
                          </div>
                          <div>
                            <p className="font-bold text-white tracking-tight">{row.type}</p>
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-tighter">{row.sub}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-xs font-mono text-slate-300 bg-black/20 px-2 py-1 rounded w-fit border border-white/5">{row.period}</p>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <span className={`text-base font-black ${row.color}`}>
                          {row.days > 0 ? `+${row.days}` : row.days}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="px-3 py-1 bg-slate-800 text-[10px] font-black uppercase text-slate-400 rounded-lg border border-border-dark">
                          {row.status}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
                          <span className="text-xs text-slate-400 font-medium italic">{row.auth}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 px-8 flex justify-center">
               <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all bg-background-dark px-6 py-2 rounded-xl border border-border-dark">Ver Histórico de Anos Anteriores</button>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default SummaryPage;
