import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { addIcons } from 'ionicons';
import { trophyOutline, barChartOutline, statsChartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-relatorios',
  templateUrl: './relatorios.page.html',
  styleUrls: ['./relatorios.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonMenuButton, IonCard, IonCardHeader, IonCardTitle, 
    IonCardContent, IonIcon
  ]
})
export class RelatoriosPage implements OnInit {
  totalSuportes = 0;
  prioridadeStats = { baixa: 0, media: 0, alta: 0, critica: 0 };
  statusStats = { pendentes: 0, emAndamento: 0, finalizados: 0, cancelados: 0 };
  topColaborador: { nome: string, count: number } | null = null;

  constructor(private techSupportService: TechSupportService) {
    addIcons({ trophyOutline, barChartOutline, statsChartOutline });
  }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    this.totalSuportes = this.techSupportService.getTotalSuportes();
    this.prioridadeStats = this.techSupportService.getSuportesPorPrioridade();
    this.statusStats = this.techSupportService.getSuportesPorStatus();
    this.topColaborador = this.techSupportService.getTopColaborador();
  }

  getPercentage(value: number): number {
    if (this.totalSuportes === 0) return 0;
    return Math.round((value / this.totalSuportes) * 100);
  }
}
