import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonCard, 
  IonCardContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButton, 
  IonIcon,
  IonText,
  ToastController 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logInOutline, lockClosedOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonCard, 
    IonCardContent, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonButton, 
    IonIcon,
    IonText
  ]
})
export class LoginPage {
  usuario = '';
  senha = '';

  constructor(
    private router: Router,
    private toastController: ToastController
  ) {
    addIcons({ logInOutline, lockClosedOutline, personOutline });
  }

  async login() {
    if (!this.usuario || !this.senha) {
      const toast = await this.toastController.create({
        message: 'Por favor, preencha usuário e senha.',
        duration: 2000,
        color: 'danger',
        position: 'top'
      });
      toast.present();
      return;
    }

    // Login fake
    const toast = await this.toastController.create({
      message: 'Login realizado com sucesso!',
      duration: 1500,
      color: 'success',
      position: 'top'
    });
    toast.present();

    this.router.navigate(['/dashboard'], { replaceUrl: true });
  }
}
