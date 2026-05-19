import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-atualizar-andamento',
  templateUrl: './atualizar-andamento.page.html',
  styleUrls: ['./atualizar-andamento.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class AtualizarAndamentoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
