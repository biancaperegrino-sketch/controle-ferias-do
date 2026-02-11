
import React, { useState } from 'react';
import Layout from '../components/Layout';

const SettingsPage: React.FC = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [rollover, setRollover] = useState(true);

  return (
    <Layout>
      <div className="flex-grow py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full animate-fade-in-up">
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold leading-7 text-white sm:truncate sm:text-3xl sm:tracking-tight">Perfil e Configurações</h2>
            <p className="mt-1 text-sm text-slate-400">Gerencie suas preferências de conta e configurações do sistema.</p>
          </div>
          <div className="mt-4 flex md:ml-4 md:mt-0">
            <button className="inline-flex items-center rounded-lg bg-surface-dark px-4 py-2 text-sm font-semibold text-slate-200 shadow-sm ring-1 ring-inset ring-border-dark hover:bg-slate-800 transition-colors">
              <span className="material-icons text-base mr-2 text-slate-500">logout</span>
              Sair
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Perfil Lateral */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-surface-dark shadow-xl rounded-xl overflow-hidden border border-border-dark transition-all duration-300">
              <div className="relative h-32 bg-gradient-to-r from-blue-700 to-indigo-700">
                <div className="absolute inset-0 bg-white/5 pattern-dots"></div>
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1.5 shadow-sm border border-white/10">
                  <svg className="w-4 h-4 text-[#EA3E23]" fill="currentColor" viewBox="0 0 23 23">
                    <path d="M0 0h11v11H0z" fill="#f25022"></path>
                    <path d="M12 0h11v11H12z" fill="#7fba00"></path>
                    <path d="M0 12h11v11H0z" fill="#00a4ef"></path>
                    <path d="M12 12h11v11H12z" fill="#ffb900"></path>
                  </svg>
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Conectado</span>
                </div>
              </div>
              
              <div className="px-6 pb-6 relative">
                <div className="relative -mt-16 mb-4 flex justify-between items-end">
                  <div className="h-24 w-24 rounded-full ring-4 ring-surface-dark bg-surface-dark overflow-hidden flex items-center justify-center">
                    <img 
                      alt="Perfil" 
                      className="h-full w-full object-cover" 
                      src="https://picsum.photos/seed/jane/200/200"
                    />
                  </div>
                  <span className="inline-flex items-center rounded-md bg-blue-500/10 px-2 py-1 text-xs font-semibold text-blue-400 ring-1 ring-inset ring-blue-500/30">
                    Administrador
                  </span>
                </div>
                
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white">Jane Doe</h3>
                  <p className="text-sm font-medium text-blue-400">Diretora de Recursos Humanos</p>
                </div>
                
                <div className="mt-6 border-t border-border-dark pt-6">
                  <dl className="divide-y divide-border-dark/50">
                    <div className="py-3 grid grid-cols-3 gap-4">
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</dt>
                      <dd className="text-sm text-slate-300 col-span-2 truncate">jane.doe@empresa.com</dd>
                    </div>
                    <div className="py-3 grid grid-cols-3 gap-4">
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">ID Usuário</dt>
                      <dd className="text-xs text-blue-400 col-span-2 font-mono bg-blue-500/5 px-2 py-1 rounded w-fit border border-blue-500/10">USR-8829-XJ</dd>
                    </div>
                    <div className="py-3 grid grid-cols-3 gap-4">
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Depto.</dt>
                      <dd className="text-sm text-slate-300 col-span-2">Gente e Cultura</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 bg-amber-900/10 border border-amber-500/20 rounded-lg p-3 flex gap-3 items-start">
                  <span className="material-icons text-amber-500 text-sm mt-0.5">info</span>
                  <p className="text-[11px] text-amber-200/70 leading-relaxed">
                    Detalhes do perfil são gerenciados via Microsoft 365. Contate o suporte de TI para solicitar alterações.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface-dark shadow-xl rounded-xl border border-border-dark p-6">
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">Minhas Preferências</h3>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">Notificações por Email</span>
                    <span className="text-xs text-slate-500">Resumos semanais de saldo</span>
                  </div>
                  <button 
                    onClick={() => setEmailNotifications(!emailNotifications)}
                    className={`${emailNotifications ? 'bg-blue-600' : 'bg-slate-700'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-surface-dark`}
                  >
                    <span className={`${emailNotifications ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200`}></span>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">Modo Escuro</span>
                    <span className="text-xs text-slate-500">Sincronizar com tema do sistema</span>
                  </div>
                  <button 
                    onClick={() => setDarkMode(!darkMode)}
                    className={`${darkMode ? 'bg-blue-600' : 'bg-slate-700'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-surface-dark`}
                  >
                    <span className={`${darkMode ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200`}></span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Conteúdo Principal de Configurações */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <span className="material-icons">admin_panel_settings</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-blue-200">Painel de Controle Admin</h3>
                <p className="text-sm text-blue-400/80 mt-1">Você tem acesso de gravação às configurações globais. Mudanças aqui afetam todos os usuários.</p>
              </div>
            </div>

            <div className="bg-surface-dark shadow-xl rounded-xl border border-border-dark overflow-hidden">
              <div className="px-6 py-5 border-b border-border-dark">
                <h3 className="text-base font-bold text-white">Identidade Visual</h3>
                <p className="mt-1 text-sm text-slate-500">Personalize a aparência para sua organização.</p>
              </div>
              <div className="p-6">
                <label className="block text-sm font-medium text-slate-300">Logo da Empresa</label>
                <div className="mt-2 flex justify-center rounded-xl border border-dashed border-border-dark px-6 py-10 bg-slate-900/30 hover:bg-slate-900/50 transition-colors cursor-pointer group">
                  <div className="text-center">
                    <span className="material-symbols-outlined mx-auto h-12 w-12 text-slate-600 group-hover:text-blue-500 transition-colors text-5xl">cloud_upload</span>
                    <div className="mt-4 flex text-sm text-slate-400 justify-center">
                      <span className="font-semibold text-blue-500 hover:text-blue-400 transition-colors">Carregar um arquivo</span>
                      <p className="pl-1">ou arraste e solte</p>
                    </div>
                    <p className="text-xs text-slate-600">PNG, JPG até 2MB</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-dark shadow-xl rounded-xl border border-border-dark overflow-hidden">
              <div className="px-6 py-5 border-b border-border-dark">
                <h3 className="text-base font-bold text-white">Configuração de Política de Férias</h3>
                <p className="mt-1 text-sm text-slate-500">Defina parâmetros padrão para novos funcionários e regras de acúmulo.</p>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-slate-300" htmlFor="fiscal-year">Início do Ano Fiscal</label>
                  <select className="mt-2 block w-full rounded-lg border-0 py-2.5 pl-3 pr-10 text-white bg-slate-900 ring-1 ring-inset ring-border-dark focus:ring-2 focus:ring-blue-500 text-sm" id="fiscal-year">
                    <option>1º de Janeiro</option>
                    <option>1º de Abril</option>
                    <option>1º de Julho</option>
                    <option>1º de Outubro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300" htmlFor="default-days">Abono Anual Padrão (Dias)</label>
                  <div className="relative mt-2">
                    <input className="block w-full rounded-lg border-0 py-2 pl-3 pr-12 text-white bg-slate-900 ring-1 ring-inset ring-border-dark focus:ring-2 focus:ring-blue-500 text-sm" id="default-days" defaultValue="25" type="number" />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <span className="text-slate-500 text-xs font-bold uppercase">dias</span>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 items-center">
                      <input 
                        id="rollover" 
                        type="checkbox" 
                        checked={rollover}
                        onChange={() => setRollover(!rollover)}
                        className="h-4 w-4 rounded border-border-dark text-blue-600 bg-slate-900 focus:ring-blue-500"
                      />
                    </div>
                    <div className="text-sm leading-6">
                      <label className="font-bold text-white" htmlFor="rollover">Permitir Acúmulo de Férias</label>
                      <p className="text-slate-500">Permite que dias de férias não utilizados passem para o próximo ano fiscal automaticamente.</p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 border-t border-border-dark pt-6">
                  <label className="block text-sm font-medium text-slate-300 mb-3">Calendário de Feriados Regional</label>
                  <div className="flex items-center gap-4 p-3 bg-slate-900/50 rounded-xl border border-border-dark hover:border-blue-500/50 transition-all cursor-pointer group">
                    <div className="h-12 w-20 bg-slate-800 rounded-lg overflow-hidden relative border border-border-dark">
                      <img className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" src="https://picsum.photos/seed/map/100/100" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-bold text-white">Brasil (Nacional + SP)</p>
                      <p className="text-xs text-slate-500">Inclui todos os feriados federais e estaduais de SP</p>
                    </div>
                    <button className="text-blue-500 text-sm font-bold hover:text-blue-400 pr-2">Alterar</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-x-4 pt-4">
              <button className="text-sm font-bold text-slate-500 hover:text-white transition-colors">Redefinir</button>
              <button className="rounded-lg bg-blue-600 px-8 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all">
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SettingsPage;
