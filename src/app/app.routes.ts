import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  {
    path: 'novo-suporte',
    loadComponent: () => import('./pages/novo-suporte/novo-suporte.page').then( m => m.NovoSuportePage)
  },
  {
    path: 'lista-suportes',
    loadComponent: () => import('./pages/lista-suportes/lista-suportes.page').then( m => m.ListaSuportesPage)
  },
  {
    path: 'detalhes-suporte/:id',
    loadComponent: () => import('./pages/detalhes-suporte/detalhes-suporte.page').then( m => m.DetalhesSuportePage)
  },
  {
    path: 'atualizar-andamento/:id',
    loadComponent: () => import('./pages/atualizar-andamento/atualizar-andamento.page').then( m => m.AtualizarAndamentoPage)
  },
  {
    path: 'cadastro-colaborador',
    loadComponent: () => import('./pages/cadastro-colaborador/cadastro-colaborador.page').then( m => m.CadastroColaboradorPage)
  },
  {
    path: 'cadastro-colaborador/:id',
    loadComponent: () => import('./pages/cadastro-colaborador/cadastro-colaborador.page').then( m => m.CadastroColaboradorPage)
  },
  {
    path: 'lista-colaboradores',
    loadComponent: () => import('./pages/lista-colaboradores/lista-colaboradores.page').then( m => m.ListaColaboradoresPage)
  },
  {
    path: 'relatorios',
    loadComponent: () => import('./pages/relatorios/relatorios.page').then( m => m.RelatoriosPage)
  },
  {
    path: 'sobre',
    loadComponent: () => import('./pages/sobre/sobre.page').then( m => m.SobrePage)
  },
];
