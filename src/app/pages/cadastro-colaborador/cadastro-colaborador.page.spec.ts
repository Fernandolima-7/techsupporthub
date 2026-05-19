import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroColaboradorPage } from './cadastro-colaborador.page';

describe('CadastroColaboradorPage', () => {
  let component: CadastroColaboradorPage;
  let fixture: ComponentFixture<CadastroColaboradorPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroColaboradorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
