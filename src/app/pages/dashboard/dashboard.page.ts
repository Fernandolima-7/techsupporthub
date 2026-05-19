import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonButtons, 
  IonMenuButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonModal,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonBadge
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { addIcons } from 'ionicons';
import { closeOutline, pieChartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonButtons, 
    IonMenuButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonModal,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonBadge
  ]
})
export class DashboardPage implements OnInit {
  isModalOpen = false;
  
  totalSuportes = 0;
  statusStats = { pendentes: 0, emAndamento: 0, finalizados: 0, cancelados: 0 };
  prioridadeStats = { baixa: 0, media: 0, alta: 0, critica: 0 };

  constructor(private techSupportService: TechSupportService) {
    addIcons({ closeOutline, pieChartOutline });
  }

  ngOnInit() {
    this.loadStats();
  }

  ionViewWillEnter() {
    this.loadStats();
  }

  loadStats() {
    this.totalSuportes = this.techSupportService.getTotalSuportes();
    this.statusStats = this.techSupportService.getSuportesPorStatus();
    this.prioridadeStats = this.techSupportService.getSuportesPorPrioridade();
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  // Helper para o gráfico CSS (porcentagem)
  getPercentage(value: number): number {
    if (this.totalSuportes === 0) return 0;
    return Math.round((value / this.totalSuportes) * 100);
  }
}
