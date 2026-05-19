import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
  IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, 
  IonSelect, IonSelectOption, IonButton, IonIcon, ToastController 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { Colaborador } from '../../models/colaborador.model';
import { addIcons } from 'ionicons';
import { saveOutline } from 'ionicons/icons';
import { PrioridadeSuporte } from '../../models/suporte.model';

@Component({
  selector: 'app-novo-suporte',
  templateUrl: './novo-suporte.page.html',
  styleUrls: ['./novo-suporte.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonBackButton, IonCard, IonCardContent, IonItem, IonLabel, 
    IonInput, IonTextarea, IonSelect, IonSelectOption, IonButton, IonIcon
  ]
})
export class NovoSuportePage implements OnInit {
  nomeSolicitante = '';
  departamento = '';
  titulo = '';
  descricao = '';
  prioridade: PrioridadeSuporte = 'Baixa';
  colaboradorResponsavelId = '';

  colaboradoresAtivos: Colaborador[] = [];

  constructor(
    private techSupportService: TechSupportService,
    private router: Router,
    private toastController: ToastController
  ) {
    addIcons({ saveOutline });
  }

  ngOnInit() {
    this.colaboradoresAtivos = this.techSupportService.getColaboradoresAtivos();
  }

  async salvar() {
    if (!this.nomeSolicitante || !this.departamento || !this.titulo || !this.descricao || !this.prioridade || !this.colaboradorResponsavelId) {
      const toast = await this.toastController.create({
        message: 'Preencha todos os campos obrigatórios.',
        duration: 2000,
        color: 'warning',
        position: 'top'
      });
      toast.present();
      return;
    }

    const novoSuporte = {
      nomeSolicitante: this.nomeSolicitante,
      departamento: this.departamento,
      titulo: this.titulo,
      descricao: this.descricao,
      prioridade: this.prioridade,
      colaboradorResponsavelId: this.colaboradorResponsavelId,
      status: 'Pendente' as const
    };

    this.techSupportService.addSuporte(novoSuporte);

    const toast = await this.toastController.create({
      message: 'Chamado aberto com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();

    this.router.navigate(['/lista-suportes']);
  }
}
