import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaColaboradoresPage } from './lista-colaboradores.page';

describe('ListaColaboradoresPage', () => {
  let component: ListaColaboradoresPage;
  let fixture: ComponentFixture<ListaColaboradoresPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaColaboradoresPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
