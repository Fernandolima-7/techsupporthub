import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
  IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, 
  IonSelectOption, IonButton, IonIcon, ToastController 
} from '@ionic/angular/standalone';
import { TechSupportService } from '../../services/tech-support.service';
import { Colaborador } from '../../models/colaborador.model';
import { addIcons } from 'ionicons';
import { saveOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cadastro-colaborador',
  templateUrl: './cadastro-colaborador.page.html',
  styleUrls: ['./cadastro-colaborador.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonBackButton, IonCard, IonCardContent, IonItem, IonLabel, 
    IonInput, IonSelect, IonSelectOption, IonButton, IonIcon
  ]
})
export class CadastroColaboradorPage implements OnInit {
  colaborador: Colaborador = {
    id: '',
    nome: '',
    especialidade: '',
    contato: '',
    situacao: 'Ativo'
  };
  isEditing = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private techSupportService: TechSupportService,
    private toastController: ToastController
  ) {
    addIcons({ saveOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditing = true;
      const colab = this.techSupportService.getColaboradorById(id);
      if (colab) {
        this.colaborador = { ...colab };
      }
    }
  }

  async salvar() {
    if (!this.colaborador.nome || !this.colaborador.especialidade || !this.colaborador.contato) {
      const toast = await this.toastController.create({
        message: 'Preencha todos os campos obrigatórios.',
        duration: 2000,
        color: 'warning',
        position: 'top'
      });
      toast.present();
      return;
    }

    if (this.isEditing) {
      this.techSupportService.updateColaborador(this.colaborador);
    } else {
      const novoColab = {
        nome: this.colaborador.nome,
        especialidade: this.colaborador.especialidade,
        contato: this.colaborador.contato,
        situacao: this.colaborador.situacao
      };
      this.techSupportService.addColaborador(novoColab);
    }

    const toast = await this.toastController.create({
      message: `Colaborador ${this.isEditing ? 'atualizado' : 'cadastrado'} com sucesso!`,
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();

    this.router.navigate(['/lista-colaboradores']);
  }
}
