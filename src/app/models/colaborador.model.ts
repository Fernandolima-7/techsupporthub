export interface Colaborador {
  id: string;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: 'Ativo' | 'Inativo';
}
