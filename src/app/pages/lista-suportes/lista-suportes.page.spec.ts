import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaSuportesPage } from './lista-suportes.page';

describe('ListaSuportesPage', () => {
  let component: ListaSuportesPage;
  let fixture: ComponentFixture<ListaSuportesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaSuportesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
