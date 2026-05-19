import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-novo-suporte',
  templateUrl: './novo-suporte.page.html',
  styleUrls: ['./novo-suporte.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class NovoSuportePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
