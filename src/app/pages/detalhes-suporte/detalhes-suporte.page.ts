import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
  IonBadge, IonIcon, IonButton 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { Suporte } from '../../models/suporte.model';
import { Colaborador } from '../../models/colaborador.model';
import { addIcons } from 'ionicons';
import { buildOutline, timeOutline, personOutline, businessOutline, documentTextOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detalhes-suporte',
  templateUrl: './detalhes-suporte.page.html',
  styleUrls: ['./detalhes-suporte.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, 
    IonCardSubtitle, IonCardContent, IonBadge, IonIcon, IonButton
  ]
})
export class DetalhesSuportePage implements OnInit {
  suporte: Suporte | undefined;
  responsavel: Colaborador | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private techSupportService: TechSupportService
  ) {
    addIcons({ buildOutline, timeOutline, personOutline, businessOutline, documentTextOutline });
  }

  ngOnInit() {
    this.loadSuporte();
  }

  ionViewWillEnter() {
    this.loadSuporte();
  }

  loadSuporte() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.suporte = this.techSupportService.getSuporteById(id);
      if (this.suporte) {
        this.responsavel = this.techSupportService.getColaboradorById(this.suporte.colaboradorResponsavelId);
      }
    }
  }

  atualizar() {
    if (this.suporte) {
      this.router.navigate(['/atualizar-andamento', this.suporte.id]);
    }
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
