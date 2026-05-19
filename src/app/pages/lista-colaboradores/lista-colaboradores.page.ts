import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-lista-colaboradores',
  templateUrl: './lista-colaboradores.page.html',
  styleUrls: ['./lista-colaboradores.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ListaColaboradoresPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
