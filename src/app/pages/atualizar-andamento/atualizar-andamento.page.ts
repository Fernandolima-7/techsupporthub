import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
  IonCard, IonCardContent, IonItem, IonLabel, IonSelect, IonSelectOption, 
  IonTextarea, IonButton, IonIcon, ToastController 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { Suporte, StatusSuporte } from '../../models/suporte.model';
import { Colaborador } from '../../models/colaborador.model';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-atualizar-andamento',
  templateUrl: './atualizar-andamento.page.html',
  styleUrls: ['./atualizar-andamento.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonBackButton, IonCard, IonCardContent, IonItem, IonLabel, 
    IonSelect, IonSelectOption, IonTextarea, IonButton, IonIcon
  ]
})
export class AtualizarAndamentoPage implements OnInit {
  suporte: Suporte | undefined;
  colaboradoresAtivos: Colaborador[] = [];
  
  novoStatus: StatusSuporte = 'Em andamento';
  novoResponsavelId = '';
  novaObservacao = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private techSupportService: TechSupportService,
    private toastController: ToastController
  ) {
    addIcons({ checkmarkCircleOutline });
  }

  ngOnInit() {
    this.colaboradoresAtivos = this.techSupportService.getColaboradoresAtivos();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.suporte = this.techSupportService.getSuporteById(id);
      if (this.suporte) {
        this.novoStatus = this.suporte.status;
        this.novoResponsavelId = this.suporte.colaboradorResponsavelId;
      }
    }
  }

  async salvar() {
    if (!this.suporte) return;
    
    if (!this.novaObservacao) {
      const toast = await this.toastController.create({
        message: 'A observação é obrigatória.',
        duration: 2000,
        color: 'warning',
        position: 'top'
      });
      toast.present();
      return;
    }

    const responsavel = this.techSupportService.getColaboradorById(this.novoResponsavelId);
    const nomeResp = responsavel ? responsavel.nome : 'Sistema';

    this.techSupportService.updateAndamentoSuporte(
      this.suporte.id,
      this.novoStatus,
      this.novaObservacao,
      this.novoResponsavelId,
      nomeResp
    );

    const toast = await this.toastController.create({
      message: 'Andamento atualizado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();

    this.router.navigate(['/detalhes-suporte', this.suporte.id]);
  }
}
