
import React, { useState, useRef } from 'react';
import Layout from '../components/Layout';
import { INITIAL_HOLIDAYS } from '../constants';
import { Holiday } from '../types';

const HolidaysPage: React.FC = () => {
  const [holidays, setHolidays] = useState<Holiday[]>(INITIAL_HOLIDAYS);
  const [importing, setImporting] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImporting(true);
      // Simulação de processamento de arquivo
      setTimeout(() => {
        const newHoliday: Holiday = {
          id: `H-${Date.now()}`,
          name: `Feriado Importado (${file.name})`,
          date: '25 Dez, 2024',
          type: 'Estadual',
          region: 'Rio de Janeiro',
          color: 'bg-amber-900/40 text-amber-300'
        };
        setHolidays(prev => [newHoliday, ...prev]);
        setImporting(false);
        setShowImportModal(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }, 2000);
    }
  };

  return (
    <Layout>
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-border-dark px-8 py-5 flex items-center justify-between shadow-lg shadow-black/5">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Gestão de Calendário</h1>
          <p className="text-sm text-text-muted mt-0.5">Configuração de feriados e datas suspensas para a organização.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowImportModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-300 bg-surface-dark border border-border-dark rounded-xl hover:bg-surface-hover transition-all"
          >
            <span className="material-icons text-lg">upload_file</span>
            Importar Tabela
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl transition-all shadow-md shadow-primary/20">
            <span className="material-icons text-lg">add</span>
            Novo Feriado
          </button>
        </div>
      </header>

      <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in-up">
        
        {/* Filtros e Busca */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2">
            <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase rounded-lg shadow-lg shadow-primary/20 cursor-pointer">Todos</span>
            <span className="px-4 py-1.5 bg-surface-dark text-slate-400 text-[10px] font-black uppercase rounded-lg border border-border-dark hover:text-white cursor-pointer transition-colors">Nacional</span>
            <span className="px-4 py-1.5 bg-surface-dark text-slate-400 text-[10px] font-black uppercase rounded-lg border border-border-dark hover:text-white cursor-pointer transition-colors">Estadual</span>
          </div>
          <div className="relative w-full md:w-80">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg">search</span>
            <input 
              className="w-full pl-10 pr-4 py-2.5 bg-surface-dark border border-border-dark rounded-xl text-sm text-white focus:ring-2 focus:ring-primary outline-none placeholder-slate-600"
              placeholder="Pesquisar feriado..."
            />
          </div>
        </div>

        {/* Holiday Table */}
        <div className="bg-surface-dark border border-border-dark rounded-2xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-background-dark/50 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-border-dark">
                <tr>
                  <th className="px-8 py-5">Feriado / Evento</th>
                  <th className="px-8 py-5">Data</th>
                  <th className="px-8 py-5">Tipo</th>
                  <th className="px-8 py-5">Região</th>
                  <th className="px-8 py-5">Abrangência</th>
                  <th className="px-8 py-5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/50">
                {holidays.map((h) => (
                  <tr key={h.id} className="hover:bg-primary/5 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl ${h.type === 'Nacional' ? 'bg-indigo-500/10 text-indigo-400' : h.type === 'Estadual' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'} border border-current/10 group-hover:scale-110 transition-transform`}>
                          <span className="material-icons-round">{h.type === 'Corporativo' ? 'business' : 'celebration'}</span>
                        </div>
                        <span className="font-bold text-white tracking-tight">{h.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-xs font-mono font-bold text-slate-300 bg-background-dark/50 px-3 py-1.5 rounded-lg border border-border-dark">{h.date}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5 ${h.color}`}>
                        {h.type}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 text-slate-400">
                        <span className="material-icons text-sm">public</span>
                        <span className="text-xs font-bold">{h.region || 'Brasil'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${h.type === 'Nacional' ? 'w-full bg-indigo-500' : 'w-1/4 bg-amber-500'} opacity-60`}></div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-slate-600 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                        <span className="material-icons">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-4 bg-slate-900/30 border-t border-border-dark flex justify-between items-center text-[10px] font-black uppercase text-slate-500 tracking-widest">
            <span>Total de {holidays.length} datas cadastradas</span>
            <div className="flex gap-4">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-500"></span> Nacional</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Estadual</span>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 flex gap-6 items-start">
          <div className="p-3 bg-primary/20 rounded-xl text-primary flex items-center justify-center">
            <span className="material-icons">tips_and_updates</span>
          </div>
          <div>
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">Dica de Produtividade</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              O sistema calcula automaticamente o saldo de dias úteis com base nesta tabela. Feriados Estaduais são aplicados apenas a colaboradores vinculados à respectiva Região.
            </p>
          </div>
        </div>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-surface-dark w-full max-w-md rounded-2xl border border-border-dark shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="px-6 py-5 border-b border-border-dark flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Importar Feriados</h3>
              <button onClick={() => setShowImportModal(false)} className="text-slate-500 hover:text-white"><span className="material-icons">close</span></button>
            </div>
            <div className="p-8">
              <div 
                onClick={handleImportClick}
                className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer ${importing ? 'border-primary bg-primary/5' : 'border-border-dark hover:border-primary/50 hover:bg-primary/5'}`}
              >
                {importing ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-black text-primary uppercase tracking-widest">Processando arquivo...</p>
                  </div>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-5xl text-slate-600 mb-4">cloud_upload</span>
                    <p className="text-sm font-bold text-white text-center">Clique para selecionar ou arraste o arquivo</p>
                    <p className="text-xs text-slate-500 mt-2">Suporta CSV, XLSX ou XLS</p>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept=".csv, .xlsx, .xls"
                />
              </div>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="material-icons text-emerald-500 text-sm">check_circle</span>
                  <span>Coluna 'Tipo' aceita 'Nacional' ou 'Estadual'</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="material-icons text-emerald-500 text-sm">check_circle</span>
                  <span>Coluna 'Região' para feriados específicos</span>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-slate-900/50 border-t border-border-dark flex justify-end gap-3">
              <button 
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-white transition-colors"
              >
                Cancelar
              </button>
              <button 
                className="px-6 py-2 bg-primary text-white text-sm font-black rounded-xl shadow-lg shadow-primary/20 uppercase tracking-widest"
              >
                Download Template
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default HolidaysPage;
