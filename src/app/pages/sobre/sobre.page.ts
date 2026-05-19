import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, 
  IonCard, IonCardContent, IonIcon, IonList, IonItem, IonLabel 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, logoAngular, codeSlashOutline, personOutline, laptopOutline } from 'ionicons/icons';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonMenuButton, IonCard, IonCardContent, IonIcon, IonList, 
    IonItem, IonLabel
  ]
})
export class SobrePage implements OnInit {

  constructor() {
    addIcons({ logoIonic, logoAngular, codeSlashOutline, personOutline, laptopOutline });
  }

  ngOnInit() {
  }

}
