export type StatusSuporte = 'Pendente' | 'Em andamento' | 'Finalizado' | 'Cancelado';
export type PrioridadeSuporte = 'Baixa' | 'Média' | 'Alta' | 'Crítica';

export interface TimelineEntry {
  data: Date;
  status: StatusSuporte;
  observacao: string;
  responsavel: string;
}

export interface Suporte {
  id: string;
  nomeSolicitante: string;
  departamento: string;
  titulo: string;
  descricao: string;
  prioridade: PrioridadeSuporte;
  colaboradorResponsavelId: string; // Referência ao ID do colaborador
  dataAbertura: Date;
  status: StatusSuporte;
  timeline: TimelineEntry[];
}
