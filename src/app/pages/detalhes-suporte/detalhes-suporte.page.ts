import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-detalhes-suporte',
  templateUrl: './detalhes-suporte.page.html',
  styleUrls: ['./detalhes-suporte.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class DetalhesSuportePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
