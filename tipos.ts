import React from 'react';

// Define tipos para toda a aplicação

export enum EstadoVisualizacao {
  PAINEL = 'PAINEL',
  AUDITORIA_FISCAL = 'AUDITORIA_FISCAL',
  CONSULTA = 'CONSULTA',
  HISTORICO = 'HISTORICO',
  CONFIGURACOES = 'CONFIGURACOES'
}

export interface PendenciaFiscal {
  id: string;
  data: string; // Formato ISO YYYY-MM-DD
  cliente: string;
  valor: number;
  descricao: string;
  status: string; // ex: "Pendente", "Sem Nota", "Erro Emissão"
}

export interface EstatisticasFiscais {
  pendentesNoMes: number;
  pendentesNoAno: number;
  totalAnalisado: number;
}

export interface ResultadoAuditoria {
  estatisticas: EstatisticasFiscais;
  pendencias: PendenciaFiscal[];
  analisePeriodo: string; // Comentário da IA sobre o período
}

export interface ItemBarraLateral {
  id: EstadoVisualizacao;
  rotulo: string;
  icone: React.ReactNode;
}