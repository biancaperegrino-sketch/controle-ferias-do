
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="font-display antialiased text-slate-200 bg-background-dark min-h-screen flex flex-col relative overflow-hidden">
      {/* Imagem de Fundo com Blur */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Escritório corporativo moderno" 
          className="w-full h-full object-cover blur-md scale-105 opacity-40" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSvroWoksdmgqCDJredXWfCuo_vAIYJ_oEtPFPVfW952Y1G8IJep1eQWewdmvojghKxTR-gYoMqvFaHou1gVNMBpr-bheTTpe6ZmgHfp8GzqMdOKQGYmYCHAfJKX277EmwRtuNlDbrqucxVOxKObCJVol9xIxvUfS1ac9qSA_ItWSZEFtSnCPs3y5rXQU6ZWYcanq3arD6Ms_UO3RM5C_a6dg7CYTyGf2SDiRcUMCvdT5IF8JTREW2yDz1dg5eLhEPUmQN11QRLw"
        />
        <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-slate-900/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md bg-slate-900/40 backdrop-blur-xl shadow-2xl rounded-xl overflow-hidden border border-white/10 animate-fade-in-up ring-1 ring-white/5">
          <div className="px-8 pt-10 pb-6 text-center">
            <div className="mx-auto flex items-center justify-center mb-6">
              <img 
                alt="Logo Corporativo" 
                className="h-16 w-auto object-contain brightness-0 invert opacity-90" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuHwBwrCDNxObmu7SFxhJc9VZ-antOzrQa8kGqMotU9vON6gxBQvG5gzbpQHpA3nqX9MaWk6zWvb8mBJx-a4O3gn3KKoOiv9zkrT6axJ19BDIfN87AReot6EYObXA6Cvncp7Dl3uAaN9l4JQNFfQixCuhabovqXcxiryiyjRIaqLWjc8rMnx-x_NwlNdt0v01TBQtRPvsOcrwciVNpiL7VZR3dwzRGEdHGkE9DlfPv9-vLMFK-ob32H7yzr-Bcy8cad7uVFNcLKg"
              />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Controle de Férias</h1>
            <p className="text-slate-400 text-sm">Bem-vindo de volta. Entre para gerenciar seus saldos de folgas.</p>
          </div>
          
          <div className="px-8 pb-10 space-y-6">
            <button 
              onClick={() => navigate('/')} 
              className="w-full group relative flex items-center justify-center gap-3 bg-[#2f2f2f] hover:bg-[#383838] border border-white/10 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-slate-900"
            >
              <svg className="w-5 h-5" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <rect fill="#F25022" height="9" width="9" x="1" y="1"></rect>
                <rect fill="#7FBA00" height="9" width="9" x="11" y="1"></rect>
                <rect fill="#00A4EF" height="9" width="9" x="1" y="11"></rect>
                <rect fill="#FFB900" height="9" width="9" x="11" y="11"></rect>
              </svg>
              <span>Entrar com Microsoft 365</span>
            </button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-transparent text-slate-500 text-xs uppercase tracking-wider backdrop-blur-md">Acesso Seguro</span>
              </div>
            </div>
            
            <div className="rounded-lg bg-black/20 p-4 border border-white/5 shadow-inner">
              <div className="flex gap-3">
                <span className="material-icons text-slate-500 text-sm mt-0.5">lock</span>
                <p className="text-xs text-slate-400 leading-relaxed">
                  O acesso a este portal é restrito a funcionários ativos. A autenticação é gerenciada via <span className="font-medium text-slate-300">Microsoft Entra ID</span>. Por favor, utilize suas credenciais corporativas.
                </p>
              </div>
            </div>
          </div>
          
          <div className="px-8 py-4 bg-black/20 border-t border-white/5 text-center backdrop-blur-sm">
            <a className="text-xs text-blue-400 hover:text-blue-300 font-medium hover:underline transition-colors flex items-center justify-center gap-1" href="#">
              Problemas ao entrar? Contate o Suporte de TI
              <span className="material-icons text-[14px]">open_in_new</span>
            </a>
          </div>
        </div>
      </div>
      
      <footer className="relative z-10 py-6 text-center text-slate-500 text-xs">
        <p>© 2024 FGV DO. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default LoginPage;
