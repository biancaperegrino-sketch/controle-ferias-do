
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const NewEmployeePage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 overflow-hidden z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-surface-dark shadow-2xl rounded-xl overflow-hidden border border-white/10 animate-fade-in-up">
        <div className="py-6 px-6 bg-surface-darker border-b border-border-dark flex justify-between items-center">
          <h2 className="text-xl font-medium text-white">Novo Funcionário</h2>
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-white">
            <span className="material-icons">close</span>
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div className="flex items-center space-x-5">
            <span className="h-16 w-16 rounded-full overflow-hidden bg-surface-darker border border-border-dark flex justify-center items-center">
              <span className="material-icons text-slate-500 text-3xl">person</span>
            </span>
            <button className="py-2 px-3 border border-border-dark rounded-lg text-sm text-slate-200 hover:bg-white/5">Alterar Avatar</button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300">Nome Completo</label>
              <input className="w-full mt-1 bg-background-dark border-border-dark rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none" type="text" placeholder="ex: Maria Silva"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300">Email</label>
              <input className="w-full mt-1 bg-background-dark border-border-dark rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none" type="email" placeholder="maria@empresa.com"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300">Unidade</label>
                <select className="w-full mt-1 bg-background-dark border-border-dark rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary outline-none">
                  <option>Engenharia</option>
                  <option>Produto</option>
                  <option>RH</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300">Data de Início</label>
                <input className="w-full mt-1 bg-background-dark border-border-dark rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary outline-none" type="date"/>
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 flex justify-end gap-3 border-t border-border-dark bg-surface-darker/50">
          <button onClick={() => navigate(-1)} className="py-2 px-4 border border-border-dark rounded-lg text-slate-300 hover:bg-white/5 transition-colors">Cancelar</button>
          <button onClick={() => navigate(-1)} className="py-2 px-6 bg-primary text-white rounded-lg font-medium shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">Salvar Funcionário</button>
        </div>
      </div>
    </div>
  );
};

export const NewVacationPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="flex-grow flex items-center justify-center p-8 bg-background-dark min-h-screen">
      <div className="w-full max-w-4xl bg-surface-dark rounded-xl shadow-2xl border border-slate-700 overflow-hidden animate-fade-in-up">
        <div className="px-8 py-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/30">
          <div>
            <h2 className="text-xl font-bold text-white">Registrar Férias</h2>
            <p className="text-sm text-slate-400 mt-1">Agende solicitações ou registre histórico de folgas para auditoria.</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-white">
            <span className="material-icons">close</span>
          </button>
        </div>
        <div className="px-8 py-8">
          <form className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
            <div className="col-span-2 space-y-2">
              <label className="text-sm font-medium text-slate-300">Funcionário</label>
              <input className="w-full bg-input-dark border-slate-600 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="Buscar por nome..."/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Data de Início</label>
              <input className="w-full bg-input-dark border-slate-600 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary outline-none" type="date"/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Data de Término</label>
              <input className="w-full bg-input-dark border-slate-600 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary outline-none" type="date"/>
            </div>
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-400 mb-2 uppercase">Dias Corridos</span>
                <div className="text-4xl font-bold text-white">12</div>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20 flex flex-col items-center">
                <span className="text-xs font-semibold text-blue-400 mb-2 uppercase">Dias Úteis</span>
                <div className="text-4xl font-bold text-blue-400">8</div>
              </div>
            </div>
          </form>
        </div>
        <div className="px-8 py-5 bg-slate-800/50 border-t border-slate-700 flex justify-end gap-3">
          <button onClick={() => navigate(-1)} className="px-4 py-2.5 text-slate-300 hover:text-white transition-colors font-medium">Cancelar</button>
          <button onClick={() => navigate(-1)} className="bg-primary px-8 py-2.5 text-white rounded-lg font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">Salvar Registro</button>
        </div>
      </div>
    </div>
  );
};
