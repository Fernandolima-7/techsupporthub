import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { 
  IonApp, 
  IonRouterOutlet, 
  IonSplitPane, 
  IonMenu, 
  IonContent, 
  IonList, 
  IonListHeader, 
  IonNote, 
  IonMenuToggle, 
  IonItem, 
  IonIcon, 
  IonLabel 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  homeSharp, 
  addCircleOutline, 
  addCircleSharp,
  listOutline,
  listSharp,
  peopleOutline,
  peopleSharp,
  personAddOutline,
  personAddSharp,
  barChartOutline,
  barChartSharp,
  informationCircleOutline,
  informationCircleSharp,
  logOutOutline,
  logOutSharp
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    IonApp, 
    IonRouterOutlet, 
    IonSplitPane, 
    IonMenu, 
    IonContent, 
    IonList, 
    IonListHeader, 
    IonNote, 
    IonMenuToggle, 
    IonItem, 
    IonIcon, 
    IonLabel
  ],
})
export class AppComponent {
  public appPages = [
    { title: 'Dashboard', url: '/dashboard', icon: 'home' },
    { title: 'Novo Suporte', url: '/novo-suporte', icon: 'add-circle' },
    { title: 'Lista de Suportes', url: '/lista-suportes', icon: 'list' },
    { title: 'Novo Colaborador', url: '/cadastro-colaborador', icon: 'person-add' },
    { title: 'Colaboradores', url: '/lista-colaboradores', icon: 'people' },
    { title: 'Relatórios', url: '/relatorios', icon: 'bar-chart' },
    { title: 'Sobre', url: '/sobre', icon: 'information-circle' },
  ];

  constructor(private router: Router) {
    addIcons({ 
      homeOutline, homeSharp, 
      addCircleOutline, addCircleSharp,
      listOutline, listSharp,
      peopleOutline, peopleSharp,
      personAddOutline, personAddSharp,
      barChartOutline, barChartSharp,
      informationCircleOutline, informationCircleSharp,
      logOutOutline, logOutSharp
    });
  }

  logout() {
    this.router.navigate(['/login'], { replaceUrl: true });
  }

  // Não mostrar o menu na tela de login
  showMenu(): boolean {
    return this.router.url !== '/login';
  }
}
