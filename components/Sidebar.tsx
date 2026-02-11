import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isSelected = (path: string) => location.pathname === path;

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: 'dashboard' },
    { path: '/employees', label: 'Colaboradores', icon: 'people' },
    { path: '/vacations', label: 'Férias', icon: 'flight_takeoff' },
    { path: '/analytics', label: 'Análises', icon: 'bar_chart' },
    { path: '/holidays', label: 'Feriados', icon: 'calendar_today' },
  ];

  return (
    <aside className="w-64 bg-surface-dark border-r border-border-dark flex flex-col h-full shrink-0 transition-all duration-300">
      <div className="h-24 flex flex-col justify-center px-6 border-b border-border-dark">
        <div className="flex flex-col items-start w-full gap-2">
          <img 
            alt="FGV DO Logo" 
            className="h-8 w-auto object-contain brightness-0 invert opacity-90" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEJLpFlz0Vjh3qMVDznNz5p8t0DwhOhBG25NwrGb3KG0WKQy8NgEZoX74cGLtfPEV95P1ZKo8jcH18Tu5_3ZD37WXk8C-b5UBAY_NKg2h8bB8NZMl7rZOoYPL1DGPIeCihV0MW8KYJO6YESxhBZIYX5kG4s3oSDOF0NbDNgIf-luXhEkfftCQarL2qhsiyR_l13akrfB6JmK-sPH_yp7lrlX4Zoqcon0MOqKCdMKu80BsIh2nMyk83_Uv63O_AvDONfLM1yy9TZw"
          />
          <span className="text-sm font-semibold tracking-wide text-white/90">Controle de Férias</span>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        {menuItems.map(item => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all group ${isSelected(item.path) ? 'bg-primary/20 text-blue-200 shadow-sm' : 'text-text-muted hover:bg-surface-hover hover:text-white'}`}
          >
            <span className={`material-icons text-xl ${isSelected(item.path) ? 'text-primary' : 'group-hover:text-primary transition-colors'}`}>
              {item.icon}
            </span>
            {item.label}
          </Link>
        ))}
        
        <div className="pt-4 mt-4 border-t border-border-dark">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Sistema</p>
          <Link 
            to="/settings" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all group ${isSelected('/settings') ? 'bg-primary/20 text-blue-200' : 'text-text-muted hover:bg-surface-hover hover:text-white'}`}
          >
            <span className={`material-icons text-xl ${isSelected('/settings') ? 'text-primary' : 'group-hover:text-primary transition-colors'}`}>
              settings
            </span>
            Configurações
          </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-border-dark bg-surface-dark">
        <div className="flex items-center gap-3">
          <img 
            alt="Ricardo Silva" 
            className="w-10 h-10 rounded-full ring-2 ring-border-dark object-cover" 
            src="https://picsum.photos/seed/manager/100/100" 
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Alex Morgan</p>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-[10px] text-slate-400 truncate uppercase font-bold tracking-wider">M365 Conectado</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="text-slate-400 hover:text-rose-400 transition-colors"
            title="Sair"
          >
            <span className="material-icons text-xl">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;