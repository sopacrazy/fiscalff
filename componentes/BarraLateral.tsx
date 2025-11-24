import React from 'react';
import { FileSearch, History, Settings, ShieldCheck, LayoutDashboard, Search } from 'lucide-react';
import { ItemBarraLateral, EstadoVisualizacao } from '../tipos';

interface PropsBarraLateral {
  telaAtual: EstadoVisualizacao;
  aoMudarTela: (tela: EstadoVisualizacao) => void;
}

export const BarraLateral: React.FC<PropsBarraLateral> = ({ telaAtual, aoMudarTela }) => {
  const itens: ItemBarraLateral[] = [
    { id: EstadoVisualizacao.PAINEL, rotulo: 'Visão Geral', icone: <LayoutDashboard size={20} /> },
    { id: EstadoVisualizacao.CONSULTA, rotulo: 'Consultar Vendas', icone: <Search size={20} /> },
    { id: EstadoVisualizacao.AUDITORIA_FISCAL, rotulo: 'Auditoria Manual', icone: <FileSearch size={20} /> },
    { id: EstadoVisualizacao.HISTORICO, rotulo: 'Histórico de Logs', icone: <History size={20} /> },
    { id: EstadoVisualizacao.CONFIGURACOES, rotulo: 'Configurações', icone: <Settings size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-20 shadow-xl transition-all duration-300">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-emerald-600 p-2 rounded-lg">
           <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold tracking-tight leading-tight">FiscalFF</span>
          <span className="text-xs text-slate-400 font-medium">Portal Contábil</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        {itens.map((item) => (
          <button
            key={item.id}
            onClick={() => aoMudarTela(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              telaAtual === item.id
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className={`${telaAtual === item.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
              {item.icone}
            </span>
            <span className="font-medium text-sm">{item.rotulo}</span>
            {telaAtual === item.id && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-sm"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-3 border border-slate-700">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-xs font-bold">
            JS
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium truncate">João Silva</span>
            <span className="text-xs text-slate-400 truncate">Contador Admin</span>
          </div>
        </div>
      </div>
    </aside>
  );
};