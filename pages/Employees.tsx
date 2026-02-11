import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { INITIAL_EMPLOYEES } from '../constants';

const EmployeesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="py-10 px-8 max-w-7xl mx-auto w-full animate-fade-in-up">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight">Diretório de Colaboradores</h2>
            <p className="text-sm text-text-muted mt-1 font-medium">Gerencie os membros da sua equipe e seus cargos em todas as unidades.</p>
          </div>
          <button 
            onClick={() => navigate('/employees/new')} 
            className="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl shadow-xl shadow-primary/20 transition-all font-bold text-sm"
          >
            <span className="material-icons-round text-lg mr-2">person_add</span>Novo Colaborador
          </button>
        </div>
        
        <div className="bg-surface-dark shadow-2xl border border-border-dark rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border-dark/50">
              <thead className="bg-slate-900/30">
                <tr>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Colaborador</th>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Cargo / Função</th>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Unidade</th>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/40">
                {INITIAL_EMPLOYEES.map((emp) => (
                  <tr key={emp.id} className="hover:bg-primary/5 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img 
                          alt={emp.name} 
                          className="h-12 w-12 rounded-2xl object-cover ring-2 ring-border-dark group-hover:ring-primary/30 transition-all shadow-sm" 
                          src={emp.avatar}
                        />
                        <div>
                          <div className="text-sm font-bold text-white group-hover:text-primary transition-colors">{emp.name}</div>
                          <div className="text-xs text-slate-500 font-medium italic">{emp.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm font-bold text-slate-300">{emp.role}</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {emp.unit}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border ${
                        emp.status === 'Ativo' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                        <span className="material-icons">edit</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-5 bg-slate-900/10 border-t border-border-dark flex justify-between items-center">
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total: <span className="text-white">{INITIAL_EMPLOYEES.length}</span> registros</p>
             <div className="flex gap-2">
                <button className="p-2 text-slate-400 hover:text-white transition-all"><span className="material-icons-round">chevron_left</span></button>
                <button className="p-2 text-slate-400 hover:text-white transition-all"><span className="material-icons-round">chevron_right</span></button>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EmployeesPage;