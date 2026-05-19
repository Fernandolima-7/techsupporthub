import { Injectable } from '@angular/core';
import { Colaborador } from '../models/colaborador.model';
import { Suporte, StatusSuporte, PrioridadeSuporte } from '../models/suporte.model';

@Injectable({
  providedIn: 'root'
})
export class TechSupportService {
  private colaboradores: Colaborador[] = [
    { id: '1', nome: 'Ana Silva', especialidade: 'Redes', contato: 'ana.silva@tech.com', situacao: 'Ativo' },
    { id: '2', nome: 'Carlos Souza', especialidade: 'Hardware', contato: 'carlos.souza@tech.com', situacao: 'Ativo' },
    { id: '3', nome: 'Mariana Costa', especialidade: 'Software', contato: 'mariana.costa@tech.com', situacao: 'Inativo' },
    { id: '4', nome: 'João Pedro', especialidade: 'Segurança', contato: 'joao.pedro@tech.com', situacao: 'Ativo' },
    { id: '5', nome: 'Fernanda Lima', especialidade: 'Banco de Dados', contato: 'fernanda.lima@tech.com', situacao: 'Ativo' }
  ];

  private suportes: Suporte[] = [
    {
      id: '1',
      nomeSolicitante: 'Roberto Almeida',
      departamento: 'Financeiro',
      titulo: 'Computador não liga',
      descricao: 'O computador desktop do setor parou de ligar após queda de energia.',
      prioridade: 'Alta',
      colaboradorResponsavelId: '2',
      dataAbertura: new Date(new Date().setDate(new Date().getDate() - 2)),
      status: 'Pendente',
      timeline: [
        { data: new Date(new Date().setDate(new Date().getDate() - 2)), status: 'Pendente', observacao: 'Chamado aberto.', responsavel: 'Roberto Almeida' }
      ]
    },
    {
      id: '2',
      nomeSolicitante: 'Juliana Mendes',
      departamento: 'RH',
      titulo: 'Erro no sistema de ponto',
      descricao: 'Sistema de ponto não está sincronizando os dados dos novos funcionários.',
      prioridade: 'Média',
      colaboradorResponsavelId: '3',
      dataAbertura: new Date(new Date().setDate(new Date().getDate() - 1)),
      status: 'Em andamento',
      timeline: [
        { data: new Date(new Date().setDate(new Date().getDate() - 1)), status: 'Pendente', observacao: 'Chamado aberto.', responsavel: 'Juliana Mendes' },
        { data: new Date(), status: 'Em andamento', observacao: 'Analisando os logs de sincronização.', responsavel: 'Mariana Costa' }
      ]
    },
    {
      id: '3',
      nomeSolicitante: 'Marcos Paulo',
      departamento: 'Vendas',
      titulo: 'Sem acesso à VPN',
      descricao: 'Não consigo conectar na VPN da empresa quando estou em home office.',
      prioridade: 'Crítica',
      colaboradorResponsavelId: '1',
      dataAbertura: new Date(),
      status: 'Finalizado',
      timeline: [
        { data: new Date(new Date().setHours(8)), status: 'Pendente', observacao: 'Chamado aberto.', responsavel: 'Marcos Paulo' },
        { data: new Date(new Date().setHours(9)), status: 'Em andamento', observacao: 'Verificando credenciais.', responsavel: 'Ana Silva' },
        { data: new Date(new Date().setHours(10)), status: 'Finalizado', observacao: 'Senha redefinida. Acesso restabelecido.', responsavel: 'Ana Silva' }
      ]
    }
  ];

  constructor() { }

  // --- MÉTODOS PARA COLABORADORES ---

  getColaboradores(): Colaborador[] {
    return [...this.colaboradores];
  }

  getColaboradoresAtivos(): Colaborador[] {
    return this.colaboradores.filter(c => c.situacao === 'Ativo');
  }

  getColaboradorById(id: string): Colaborador | undefined {
    return this.colaboradores.find(c => c.id === id);
  }

  addColaborador(colaborador: Omit<Colaborador, 'id'>): void {
    const novoColaborador: Colaborador = {
      ...colaborador,
      id: Math.random().toString(36).substr(2, 9)
    };
    this.colaboradores.push(novoColaborador);
  }

  updateColaborador(colaboradorAtualizado: Colaborador): void {
    const index = this.colaboradores.findIndex(c => c.id === colaboradorAtualizado.id);
    if (index !== -1) {
      this.colaboradores[index] = { ...colaboradorAtualizado };
    }
  }

  deleteColaborador(id: string): { success: boolean; message: string } {
    const hasSuportes = this.suportes.some(s => s.colaboradorResponsavelId === id);
    if (hasSuportes) {
      return { success: false, message: 'Colaborador não pode ser excluído pois possui suportes vinculados.' };
    }
    this.colaboradores = this.colaboradores.filter(c => c.id !== id);
    return { success: true, message: 'Colaborador excluído com sucesso.' };
  }

  // --- MÉTODOS PARA SUPORTES ---

  getSuportes(): Suporte[] {
    return [...this.suportes];
  }

  getSuporteById(id: string): Suporte | undefined {
    return this.suportes.find(s => s.id === id);
  }

  addSuporte(suporte: Omit<Suporte, 'id' | 'dataAbertura' | 'timeline'>): void {
    const novoSuporte: Suporte = {
      ...suporte,
      id: Math.random().toString(36).substr(2, 9),
      dataAbertura: new Date(),
      timeline: [
        {
          data: new Date(),
          status: suporte.status,
          observacao: 'Chamado aberto no sistema.',
          responsavel: suporte.nomeSolicitante
        }
      ]
    };
    this.suportes.push(novoSuporte);
  }

  updateAndamentoSuporte(id: string, novoStatus: StatusSuporte, novaObservacao: string, novoResponsavelId: string, nomeResponsavel: string): void {
    const suporte = this.getSuporteById(id);
    if (suporte) {
      suporte.status = novoStatus;
      suporte.colaboradorResponsavelId = novoResponsavelId;
      suporte.timeline.push({
        data: new Date(),
        status: novoStatus,
        observacao: novaObservacao,
        responsavel: nomeResponsavel
      });
    }
  }

  deleteSuporte(id: string): void {
    this.suportes = this.suportes.filter(s => s.id !== id);
  }

  // --- MÉTODOS PARA DASHBOARD / RELATÓRIOS ---

  getTotalSuportes(): number {
    return this.suportes.length;
  }

  getSuportesPorStatus() {
    return {
      pendentes: this.suportes.filter(s => s.status === 'Pendente').length,
      emAndamento: this.suportes.filter(s => s.status === 'Em andamento').length,
      finalizados: this.suportes.filter(s => s.status === 'Finalizado').length,
      cancelados: this.suportes.filter(s => s.status === 'Cancelado').length
    };
  }

  getSuportesPorPrioridade() {
    return {
      baixa: this.suportes.filter(s => s.prioridade === 'Baixa').length,
      media: this.suportes.filter(s => s.prioridade === 'Média').length,
      alta: this.suportes.filter(s => s.prioridade === 'Alta').length,
      critica: this.suportes.filter(s => s.prioridade === 'Crítica').length
    };
  }

  getTopColaborador() {
    if (this.suportes.length === 0) return null;

    const countMap: { [id: string]: number } = {};
    this.suportes.forEach(s => {
      if (s.colaboradorResponsavelId) {
        countMap[s.colaboradorResponsavelId] = (countMap[s.colaboradorResponsavelId] || 0) + 1;
      }
    });

    let topId = null;
    let maxCount = 0;
    for (const id in countMap) {
      if (countMap[id] > maxCount) {
        maxCount = countMap[id];
        topId = id;
      }
    }

    if (topId) {
      const colab = this.getColaboradorById(topId);
      return colab ? { nome: colab.nome, count: maxCount } : null;
    }
    return null;
  }
}
