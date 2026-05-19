import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, 
  IonFab, IonFabButton, IonIcon, IonList, IonItem, IonLabel, IonBadge, 
  IonItemSliding, IonItemOptions, IonItemOption, AlertController, ToastController 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { Colaborador } from '../../models/colaborador.model';
import { addIcons } from 'ionicons';
import { addOutline, createOutline, trashOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-lista-colaboradores',
  templateUrl: './lista-colaboradores.page.html',
  styleUrls: ['./lista-colaboradores.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonMenuButton, IonFab, IonFabButton, IonIcon, IonList, 
    IonItem, IonLabel, IonBadge, IonItemSliding, IonItemOptions, IonItemOption
  ]
})
export class ListaColaboradoresPage implements OnInit {
  colaboradores: Colaborador[] = [];

  constructor(
    private techSupportService: TechSupportService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {
    addIcons({ addOutline, createOutline, trashOutline, personOutline });
  }

  ngOnInit() {
    this.loadColaboradores();
  }

  ionViewWillEnter() {
    this.loadColaboradores();
  }

  loadColaboradores() {
    this.colaboradores = this.techSupportService.getColaboradores();
  }

  novoColaborador() {
    this.router.navigate(['/cadastro-colaborador']);
  }

  editarColaborador(id: string) {
    this.router.navigate(['/cadastro-colaborador', id]);
  }

  async confirmarExclusao(id: string) {
    const alert = await this.alertController.create({
      header: 'Confirmar Exclusão',
      message: 'Deseja realmente excluir este colaborador?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.excluirColaborador(id);
          }
        }
      ]
    });

    await alert.present();
  }

  async excluirColaborador(id: string) {
    const result = this.techSupportService.deleteColaborador(id);
    
    const toast = await this.toastController.create({
      message: result.message,
      duration: 2500,
      color: result.success ? 'success' : 'danger',
      position: 'top'
    });
    toast.present();

    if (result.success) {
      this.loadColaboradores();
    }
  }

  getBadgeColor(situacao: string): string {
    return situacao === 'Ativo' ? 'success' : 'medium';
  }
}
