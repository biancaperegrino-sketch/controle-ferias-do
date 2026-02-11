import React from 'react';
import Layout from '../components/Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const barData = [
  { name: 'RJ', agendado: 420, capacidade: 580 },
  { name: 'SP', agendado: 380, capacidade: 450 },
  { name: 'DF', agendado: 210, capacidade: 300 },
  { name: 'MG', agendado: 150, capacidade: 280 },
  { name: 'ES', agendado: 240, capacidade: 320 },
];

const pieData = [
  { name: 'Agendado', value: 45 },
  { name: 'Dedução Saldo', value: 25 },
  { name: 'Solicitação Inicial', value: 30 },
];

const COLORS = ['#10b981', '#f59e0b', '#1763cf'];

const AnalyticsPage: React.FC = () => {
  return (
    <Layout>
      <header className="h-16 flex items-center justify-between px-8 bg-white/50 dark:bg-surface-darker/50 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 z-10 sticky top-0">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Análise - Controle de Férias</h2>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center px-3 py-1.5 bg-white dark:bg-surface-dark border border-slate-300 dark:border-slate-700 rounded-xl text-sm shadow-sm">
            <span className="material-icons-round text-slate-400 text-[18px] mr-2">calendar_today</span>
            <span className="text-slate-600 dark:text-slate-300 font-medium">Ano Fiscal 2024</span>
            <span className="material-icons text-slate-400 text-[18px] ml-2 cursor-pointer">expand_more</span>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-primary/20">
            <span className="material-icons-round text-[18px]">download</span>
            Exportar Relatório
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8 animate-fade-in-up custom-scrollbar">
        <div className="max-w-7xl mx-auto space-y-8 pb-10">
          
          {/* Main Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-round text-7xl text-primary">calendar_month</span>
              </div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Total Dias Agendados</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">1.248</h3>
                <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-tighter tracking-widest">+12% VS AA</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2 font-medium italic">Maior volume na unidade RJ</p>
            </div>

            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-round text-7xl text-amber-500">warning</span>
              </div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Saldos Críticos</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">42</h3>
                <span className="text-[10px] font-black text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full uppercase tracking-widest">+5 Pendentes</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2 font-medium italic">Funcionários com &gt; 50 dias acumulados</p>
            </div>

            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-round text-7xl text-purple-500">pie_chart</span>
              </div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Média Dias Tirados</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">18,5</h3>
                <span className="text-[10px] font-black text-slate-400 bg-slate-400/10 px-2 py-0.5 rounded-full uppercase tracking-widest">Dias / Func</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2 font-medium italic">Meta: 20 dias</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-lg font-black text-slate-800 dark:text-white tracking-tight">Visão Geral por Unidade</h3>
                <select className="bg-slate-100 dark:bg-background-dark border-0 text-[11px] font-black uppercase tracking-wider rounded-lg px-4 py-2 text-slate-600 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none">
                  <option>Últimos 6 Meses</option>
                  <option>Este Ano</option>
                </select>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} barGap={10}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33415522" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={700} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} fontWeight={700} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{fill: '#33415511'}}
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#f1f5f9', fontWeight: 700, fontSize: '12px' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 800, fontSize: '10px', textTransform: 'uppercase', marginBottom: '4px' }}
                    />
                    <Bar dataKey="agendado" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Agendado" />
                    <Bar dataKey="capacidade" fill="#3b82f633" radius={[4, 4, 0, 0]} name="Capacidade Total" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 flex items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/30"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Agendado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary/20 border border-primary/30"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Capacidade</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
              <h3 className="text-lg font-black text-slate-800 dark:text-white tracking-tight mb-8">Distribuição de Solicitações</h3>
              <div className="flex-1 flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={95}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#f1f5f9', fontWeight: 700, fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">1.890</span>
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Total</span>
                </div>
              </div>
              <div className="mt-8 space-y-4">
                {pieData.map((item, i) => (
                  <div key={item.name} className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-sm shadow-sm" style={{ backgroundColor: COLORS[i] }}></div>
                      <span className="text-slate-500">{item.name}</span>
                    </div>
                    <span className="text-slate-900 dark:text-white font-black">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Unit Stats Table */}
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-900/10">
              <div>
                <h3 className="text-lg font-black text-slate-800 dark:text-white tracking-tight">Saldos Críticos por Unidade</h3>
                <p className="text-sm text-slate-500 mt-1 font-medium">Unidades com alta média de dias de férias acumulados requerendo atenção imediata.</p>
              </div>
              <button className="text-[11px] font-black uppercase tracking-widest text-primary hover:text-primary-dark transition-colors px-4 py-2 bg-primary/5 rounded-xl border border-primary/10">Ver Todas Unidades</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-surface-darker/50 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase text-slate-500 font-black tracking-widest">
                    <th className="px-8 py-5">Unidade</th>
                    <th className="px-8 py-5">Colaboradores</th>
                    <th className="px-8 py-5">Média Dias Acumulados</th>
                    <th className="px-8 py-5">Casos Críticos (&gt;50 dias)</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {[
                    { unit: 'RJ', full: 'Rio de Janeiro Ops', type: 'Sede Regional', count: 142, avg: 42.5, trend: '▲ 5%', critical: 18, status: 'Crítico', color: 'rose' },
                    { unit: 'SP', full: 'São Paulo Ops', type: 'Filial', count: 98, avg: 28.2, trend: '▼ 2%', critical: 3, status: 'Saudável', color: 'emerald' },
                    { unit: 'DF', full: 'Distrito Federal', type: 'Suporte Admin', count: 56, avg: 35.8, trend: '▬ 0%', critical: 8, status: 'Moderado', color: 'amber' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-background-dark flex items-center justify-center text-xs font-black text-slate-500 border border-slate-200 dark:border-slate-800 group-hover:border-primary/30 transition-colors">
                            {row.unit}
                          </div>
                          <div>
                            <span className="font-black text-slate-900 dark:text-white block tracking-tight text-sm">{row.full}</span>
                            <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{row.type}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-slate-600 dark:text-slate-300 font-bold">{row.count}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-900 dark:text-white font-black text-base">{row.avg}</span>
                          <span className={`text-[10px] font-black ${row.trend.includes('▲') ? 'text-rose-500' : row.trend.includes('▼') ? 'text-emerald-500' : 'text-slate-400'}`}>
                            {row.trend}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-slate-600 dark:text-slate-300 font-bold">{row.critical} Colaboradores</td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          row.color === 'rose' ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400' :
                          row.color === 'emerald' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                          'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all">
                          <span className="material-icons-round">chevron_right</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AnalyticsPage;