import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-cadastro-colaborador',
  templateUrl: './cadastro-colaborador.page.html',
  styleUrls: ['./cadastro-colaborador.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class CadastroColaboradorPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
