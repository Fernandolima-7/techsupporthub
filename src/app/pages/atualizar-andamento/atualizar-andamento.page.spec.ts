import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtualizarAndamentoPage } from './atualizar-andamento.page';

describe('AtualizarAndamentoPage', () => {
  let component: AtualizarAndamentoPage;
  let fixture: ComponentFixture<AtualizarAndamentoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AtualizarAndamentoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
