
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { INITIAL_VACATION_REQUESTS } from '../constants';
import { getAIInsights } from '../services/geminiService';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const fetchInsights = async () => {
    setLoadingAI(true);
    const context = `Total Colaboradores: 142. Dias Agendados: 320. Unidades: Engenharia, Produto, Marketing. Distribuição: RJ (78% cap), SP (65% cap), DF (45% cap).`;
    const insights = await getAIInsights(context);
    setAiInsight(insights);
    setLoadingAI(false);
  };

  return (
    <Layout>
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-border-dark px-8 py-5 flex items-center justify-between shadow-lg shadow-black/5">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard - Controle de Férias</h1>
          <p className="text-sm text-text-muted mt-0.5">Bem-vindo ao Portal de Operações da FGV DO.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/employees/new')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-300 bg-surface-dark border border-border-dark rounded-xl hover:bg-surface-hover transition-colors shadow-sm"
          >
            <span className="material-icons text-lg">person_add</span>
            Novo Colaborador
          </button>
          <button 
            onClick={() => navigate('/vacations/new')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl transition-all shadow-md shadow-primary/20"
          >
            <span className="material-icons text-lg">add_circle</span>
            Nova Movimentação
          </button>
        </div>
      </header>

      <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in-up">
        {/* IA Insights Section */}
        {aiInsight && (
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 relative animate-fade-in-up overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-primary shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
            <button onClick={() => setAiInsight(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
              <span className="material-icons">close</span>
            </button>
            <div className="flex gap-5">
              <div className="p-4 bg-primary/20 rounded-2xl text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">psychology</span>
              </div>
              <div className="flex-1">
                <h4 className="font-black text-white mb-2 flex items-center gap-2 uppercase text-xs tracking-widest">
                  Sugestões Estratégicas IA
                  <span className="text-[10px] bg-primary/30 text-primary px-2 py-0.5 rounded-full font-black animate-pulse">LIVE</span>
                </h4>
                <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{aiInsight}</div>
              </div>
            </div>
          </div>
        )}

        {/* Férias por Estado Progress Summary */}
        <div className="bg-surface-dark border border-border-dark rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold text-white">Resumo Regional</h2>
              <p className="text-sm text-text-muted">Distribuição de capacidade de férias por unidade federativa.</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary"></span> Atual</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-slate-600"></span> Projetado</div>
              </div>
              <button 
                onClick={fetchInsights}
                disabled={loadingAI}
                className="text-primary hover:text-primary-hover text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all disabled:opacity-50"
              >
                <span className="material-icons text-base">{loadingAI ? 'sync' : 'auto_awesome'}</span>
                {loadingAI ? 'Analisando...' : 'IA Insights'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Rio de Janeiro', val: '1.240', w: '78%', p: '12%', sub: '85% Cap.', trend: '+12%', color: 'text-emerald-400', bar: 'bg-primary' },
              { label: 'São Paulo', val: '980', w: '65%', p: '10%', sub: '65% Cap.', trend: '+5%', color: 'text-emerald-400', bar: 'bg-indigo-500' },
              { label: 'Brasília', val: '450', w: '45%', p: '5%', sub: '45% Cap.', trend: '-2%', color: 'text-rose-400', bar: 'bg-emerald-500' },
              { label: 'Média Nacional', val: '652', w: '55%', p: '0%', sub: 'Meta: 600', trend: 'OK', color: 'text-slate-400', bar: 'bg-slate-500' },
            ].map((state, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-300 font-bold text-sm tracking-tight">{state.label}</span>
                  <span className="text-white font-black text-xl">{state.val}</span>
                </div>
                <div className="h-2.5 w-full bg-background-dark rounded-full overflow-hidden flex shadow-inner">
                  <div className={`h-full ${state.bar} rounded-full transition-all duration-1000`} style={{ width: state.w }}></div>
                  {state.p !== '0%' && (
                    <div className="h-full bg-slate-600 rounded-r-full opacity-30" style={{ width: state.p }}></div>
                  )}
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter">
                  <span className="text-text-muted">{state.sub}</span>
                  <span className={state.color}>{state.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-dark p-6 rounded-2xl border border-border-dark shadow-lg group hover:border-primary/50 transition-all cursor-default relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10 flex justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Colaboradores Totais</p>
                <h3 className="text-4xl font-black text-white mt-3">142</h3>
                <p className="text-xs text-emerald-400 mt-2 font-bold flex items-center gap-1">
                  <span className="material-icons text-sm">trending_up</span> +4 este mês
                </p>
              </div>
              <div className="p-4 bg-primary/10 rounded-2xl text-primary transition-colors group-hover:bg-primary/20">
                <span className="material-icons text-3xl">groups</span>
              </div>
            </div>
          </div>
          <div className="bg-surface-dark p-6 rounded-2xl border border-border-dark shadow-lg group hover:border-indigo-500/50 transition-all cursor-default">
            <div className="flex justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Dias Agendados</p>
                <h3 className="text-4xl font-black text-white mt-3">320</h3>
                <p className="text-xs text-slate-400 mt-2 font-bold">Aprovação pendente: <span className="text-indigo-400">12</span></p>
              </div>
              <div className="p-4 bg-indigo-500/10 rounded-2xl text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
                <span className="material-icons text-3xl">event_available</span>
              </div>
            </div>
          </div>
          <div className="bg-surface-dark p-6 rounded-2xl border border-rose-900/40 shadow-lg group hover:border-rose-500/50 transition-all cursor-default">
            <div className="flex justify-between">
              <div>
                <p className="text-[10px] font-black text-rose-400/70 uppercase tracking-widest">Saldo Crítico</p>
                <h3 className="text-4xl font-black text-white mt-3">5</h3>
                <p className="text-xs text-rose-400/80 mt-2 font-bold">Excedendo limites Legais</p>
              </div>
              <div className="p-4 bg-rose-500/10 rounded-2xl text-rose-400 transition-colors group-hover:bg-rose-500/20">
                <span className="material-icons text-3xl">warning</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Requests Table */}
        <div className="bg-surface-dark border border-border-dark rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="px-8 py-6 border-b border-border-dark flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-900/20">
            <div>
              <h2 className="text-lg font-bold text-white">Solicitações Ativas</h2>
              <p className="text-sm text-text-muted mt-1">Revisão de ausências próximas.</p>
            </div>
            <button onClick={() => navigate('/vacations')} className="text-[11px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors">Ver todas</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-background-dark/50 text-slate-500 border-b border-border-dark uppercase text-[10px] tracking-widest font-black">
                <tr>
                  <th className="px-8 py-4">Colaborador</th>
                  <th className="px-8 py-4">Unidade</th>
                  <th className="px-8 py-4">Período</th>
                  <th className="px-8 py-4 text-right">Saldo</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/50">
                {INITIAL_VACATION_REQUESTS.slice(0, 3).map((req) => (
                  <tr key={req.id} className="hover:bg-primary/5 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img alt={req.employeeName} className="w-10 h-10 rounded-xl object-cover ring-2 ring-border-dark group-hover:ring-primary/40 transition-all" src={req.avatar} />
                        <div onClick={() => navigate('/summary')} className="cursor-pointer">
                          <p className="font-bold text-white group-hover:text-primary transition-colors">{req.employeeName}</p>
                          <p className="text-[9px] text-slate-500 uppercase font-black">{req.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-slate-400 text-xs font-bold">{req.unit}</td>
                    <td className="px-8 py-5 text-slate-300 font-mono text-xs">{req.dates}</td>
                    <td className={`px-8 py-5 text-right font-black ${req.color}`}>{req.balance}</td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-slate-600 hover:text-white transition-colors">
                        <span className="material-icons">chevron_right</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
