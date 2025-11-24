import React, { useState } from 'react';
import { Calendar, Search, Download, AlertCircle, FileWarning, ArrowRight } from 'lucide-react';
import { PendenciaFiscal } from '../tipos';

// Gerador de dados fictícios para consulta
const gerarDadosFicticios = (dataInicio: string, dataFim: string): PendenciaFiscal[] => {
  const inicio = new Date(dataInicio);
  const fim = new Date(dataFim);
  const diferencaTempo = Math.abs(fim.getTime() - inicio.getTime());
  const diferencaDias = Math.ceil(diferencaTempo / (1000 * 60 * 60 * 24)); 
  
  // Lógica para determinar quantidade de itens
  const contagemMock = Math.min(Math.max(Math.floor(diferencaDias / 2) + 2, 3), 20);
  
  const pendencias: PendenciaFiscal[] = [];
  
  for (let i = 0; i < contagemMock; i++) {
    const tempoAleatorio = inicio.getTime() + Math.random() * (fim.getTime() - inicio.getTime());
    const dataAleatoria = new Date(tempoAleatorio).toISOString().split('T')[0];

    pendencias.push({
      id: `VND-${dataAleatoria.replace(/-/g, '')}-${1000 + i}`,
      data: dataAleatoria,
      cliente: `Cliente Exemplo ${String.fromCharCode(65 + (i % 26))}`,
      valor: Math.floor(Math.random() * 5000) + 150,
      descricao: 'Venda de Mercadorias Variadas',
      status: Math.random() > 0.6 ? 'Sem Nota' : 'Erro Emissão'
    });
  }

  // Ordenar por data decrescente
  return pendencias.sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
};

export const ConsultaVendas: React.FC = () => {
  const [dataInicio, setDataInicio] = useState<string>('');
  const [dataFim, setDataFim] = useState<string>('');
  const [resultados, setResultados] = useState<PendenciaFiscal[]>([]);
  const [buscou, setBuscou] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const realizarBusca = () => {
    if (!dataInicio || !dataFim) return;

    if (new Date(dataInicio) > new Date(dataFim)) {
        alert("A data inicial não pode ser maior que a data final.");
        return;
    }

    setCarregando(true);
    setResultados([]); 
    
    // Simular atraso de rede
    setTimeout(() => {
      const dados = gerarDadosFicticios(dataInicio, dataFim);
      setResultados(dados);
      setBuscou(true);
      setCarregando(false);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      
      {/* Cabeçalho */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Consultar Pendências por Período</h1>
        <p className="text-slate-500 mt-1">
          Busque no banco de dados todas as vendas registradas que não possuem documento fiscal vinculado dentro de um intervalo de datas.
        </p>
      </div>

      {/* Cartão de Filtro */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex flex-col lg:flex-row items-end gap-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full lg:w-auto flex-1">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-500" />
                Data Inicial
              </label>
              <input
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-700"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-500" />
                Data Final
              </label>
              <input
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
                min={dataInicio}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-700"
              />
            </div>
          </div>

          <button
            onClick={realizarBusca}
            disabled={!dataInicio || !dataFim || carregando}
            className={`w-full lg:w-auto px-6 py-2.5 rounded-lg font-medium text-white flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap ${
              !dataInicio || !dataFim || carregando
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 hover:shadow-md'
            }`}
          >
            {carregando ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
            Consultar Registros
          </button>
        </div>
      </div>

      {/* Resultados */}
      {buscou && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
              Resultados Encontrados
              <span className="bg-slate-100 text-slate-600 text-xs px-2.5 py-0.5 rounded-full border border-slate-200">
                {resultados.length} registros
              </span>
            </h2>
            {resultados.length > 0 && (
              <button className="text-sm text-emerald-600 font-medium hover:text-emerald-800 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors">
                <Download className="w-4 h-4" /> Exportar Relatório
              </button>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-700 uppercase tracking-wider text-xs">
                  <tr>
                    <th className="px-6 py-4">Data</th>
                    <th className="px-6 py-4">ID Venda</th>
                    <th className="px-6 py-4">Cliente</th>
                    <th className="px-6 py-4">Descrição</th>
                    <th className="px-6 py-4 text-right">Valor (R$)</th>
                    <th className="px-6 py-4">Situação</th>
                    <th className="px-6 py-4 text-center">Detalhes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {resultados.length > 0 ? (
                    resultados.map((pendencia) => (
                      <tr key={pendencia.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-3 font-medium text-slate-900">
                          {pendencia.data}
                        </td>
                        <td className="px-6 py-3 font-mono text-xs text-slate-500 font-medium">
                          {pendencia.id}
                        </td>
                        <td className="px-6 py-3 font-medium text-slate-900">
                          {pendencia.cliente}
                        </td>
                        <td className="px-6 py-3 text-slate-500 truncate max-w-xs">
                          {pendencia.descricao}
                        </td>
                        <td className="px-6 py-3 text-right font-medium text-slate-900">
                          R$ {pendencia.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            pendencia.status === 'Sem Nota'
                              ? 'bg-red-50 text-red-700 border-red-100'
                              : 'bg-amber-50 text-amber-700 border-amber-100'
                          }`}>
                            <FileWarning className="w-3 h-3 mr-1" />
                            {pendencia.status}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-center">
                          <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                             <AlertCircle className="w-6 h-6 text-slate-300" />
                          </div>
                          <p className="font-medium text-slate-600">Nenhuma pendência encontrada</p>
                          <p className="text-sm mt-1">
                            Não há registros de vendas sem nota entre <span className="font-mono text-slate-500">{dataInicio}</span> e <span className="font-mono text-slate-500">{dataFim}</span>.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {resultados.length > 0 && (
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-6 text-xs font-medium text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  Sem Nota: {resultados.filter(r => r.status === 'Sem Nota').length}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  Erro Emissão: {resultados.filter(r => r.status === 'Erro Emissão').length}
                </div>
                <div className="sm:pl-4 sm:border-l border-slate-200">
                  Total Pendente: R$ {resultados.reduce((acc, atual) => acc + atual.valor, 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};