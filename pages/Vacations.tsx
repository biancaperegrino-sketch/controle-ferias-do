
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { INITIAL_VACATION_REQUESTS } from '../constants';

const VacationsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-border-dark px-8 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Solicitações de Férias</h1>
          <p className="text-sm text-text-muted">Gerencie o cronograma completo de ausências da organização.</p>
        </div>
        <button 
          onClick={() => navigate('/vacations/new')}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl transition-all shadow-lg shadow-primary/20"
        >
          <span className="material-icons text-lg">add_circle</span>
          Nova Solicitação
        </button>
      </header>

      <div className="p-8 max-w-[1600px] mx-auto space-y-6 animate-fade-in-up">
        <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-border-dark bg-slate-900/20 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase rounded-lg border border-primary/20 cursor-pointer">Todas</span>
              <span className="px-3 py-1 hover:bg-white/5 text-slate-500 text-[10px] font-black uppercase rounded-lg border border-transparent cursor-pointer">Aprovadas</span>
              <span className="px-3 py-1 hover:bg-white/5 text-slate-500 text-[10px] font-black uppercase rounded-lg border border-transparent cursor-pointer">Pendentes</span>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">search</span>
                <input className="pl-9 pr-4 py-2 bg-background-dark border border-border-dark rounded-xl text-xs text-white outline-none focus:ring-2 focus:ring-primary w-64" placeholder="Buscar colaborador..." />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-background-dark/50 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-border-dark">
                <tr>
                  <th className="px-8 py-4">Colaborador</th>
                  <th className="px-8 py-4">Unidade</th>
                  <th className="px-8 py-4">Datas</th>
                  <th className="px-8 py-4 text-center">Dias</th>
                  <th className="px-8 py-4">Tipo</th>
                  <th className="px-8 py-4 text-right">Saldo</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/50">
                {INITIAL_VACATION_REQUESTS.map((req) => (
                  <tr key={req.id} className="hover:bg-primary/5 transition-all group">
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <img src={req.avatar} className="w-10 h-10 rounded-xl object-cover ring-2 ring-border-dark group-hover:ring-primary/40 transition-all" alt={req.employeeName} />
                        <div>
                          <p className="font-bold text-white group-hover:text-primary transition-colors cursor-pointer" onClick={() => navigate('/summary')}>{req.employeeName}</p>
                          <p className="text-[10px] text-slate-500 font-black uppercase">{req.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <span className="text-xs font-bold text-slate-400">{req.unit}</span>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-xs text-white font-mono">{req.dates}</p>
                    </td>
                    <td className="px-8 py-4 text-center font-black text-white">10</td>
                    <td className="px-8 py-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20">Férias Anuais</span>
                    </td>
                    <td className={`px-8 py-4 text-right font-black ${req.color}`}>{req.balance}</td>
                    <td className="px-8 py-4 text-right">
                      <button className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                        <span className="material-icons">more_vert</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-4 bg-slate-900/30 border-t border-border-dark flex justify-between items-center">
            <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Exibindo {INITIAL_VACATION_REQUESTS.length} registros</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-background-dark border border-border-dark rounded-lg text-xs font-bold text-slate-400 opacity-50 cursor-not-allowed">Anterior</button>
              <button className="px-3 py-1 bg-background-dark border border-border-dark rounded-lg text-xs font-bold text-slate-400 hover:text-white transition-colors">Próxima</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VacationsPage;
