import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, 
  IonCard, IonCardContent, IonItem, IonLabel, IonBadge, IonList, 
  IonSearchbar, IonIcon, IonFab, IonFabButton, IonItemSliding, 
  IonItemOptions, IonItemOption, AlertController, ToastController 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { Suporte } from '../../models/suporte.model';
import { addIcons } from 'ionicons';
import { addOutline, eyeOutline, trashOutline, buildOutline } from 'ionicons/icons';

@Component({
  selector: 'app-lista-suportes',
  templateUrl: './lista-suportes.page.html',
  styleUrls: ['./lista-suportes.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonMenuButton, IonCard, IonCardContent, IonItem, IonLabel, 
    IonBadge, IonList, IonSearchbar, IonIcon, IonFab, IonFabButton, 
    IonItemSliding, IonItemOptions, IonItemOption
  ]
})
export class ListaSuportesPage implements OnInit {
  suportes: Suporte[] = [];
  suportesFiltrados: Suporte[] = [];
  termoBusca: string = '';

  constructor(
    private techSupportService: TechSupportService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {
    addIcons({ addOutline, eyeOutline, trashOutline, buildOutline });
  }

  ngOnInit() {
    this.loadSuportes();
  }

  ionViewWillEnter() {
    this.loadSuportes();
  }

  loadSuportes() {
    this.suportes = this.techSupportService.getSuportes();
    // Order by latest
    this.suportes.sort((a, b) => b.dataAbertura.getTime() - a.dataAbertura.getTime());
    this.filtrarSuportes();
  }

  filtrarSuportes() {
    if (!this.termoBusca.trim()) {
      this.suportesFiltrados = [...this.suportes];
      return;
    }
    const termo = this.termoBusca.toLowerCase();
    this.suportesFiltrados = this.suportes.filter(s => 
      s.titulo.toLowerCase().includes(termo) || 
      s.nomeSolicitante.toLowerCase().includes(termo)
    );
  }

  novoSuporte() {
    this.router.navigate(['/novo-suporte']);
  }

  verDetalhes(id: string) {
    this.router.navigate(['/detalhes-suporte', id]);
  }

  atualizarAndamento(id: string) {
    this.router.navigate(['/atualizar-andamento', id]);
  }

  async confirmarExclusao(id: string) {
    const alert = await this.alertController.create({
      header: 'Confirmar Exclusão',
      message: 'Deseja realmente excluir este suporte?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Excluir', 
          role: 'destructive',
          handler: () => { this.excluirSuporte(id); }
        }
      ]
    });
    await alert.present();
  }

  async excluirSuporte(id: string) {
    this.techSupportService.deleteSuporte(id);
    const toast = await this.toastController.create({
      message: 'Suporte excluído com sucesso.',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();
    this.loadSuportes();
  }

  getBadgeClassStatus(status: string): string {
    switch(status) {
      case 'Pendente': return 'badge-pendente';
      case 'Em andamento': return 'badge-andamento';
      case 'Finalizado': return 'badge-finalizado';
      case 'Cancelado': return 'badge-cancelado';
      default: return '';
    }
  }

  getBadgeClassPrioridade(prioridade: string): string {
    switch(prioridade) {
      case 'Baixa': return 'badge-baixa';
      case 'Média': return 'badge-media';
      case 'Alta': return 'badge-alta';
      case 'Crítica': return 'badge-critica';
      default: return '';
    }
  }
}
