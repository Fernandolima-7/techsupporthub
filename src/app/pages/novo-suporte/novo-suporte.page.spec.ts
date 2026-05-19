import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovoSuportePage } from './novo-suporte.page';

describe('NovoSuportePage', () => {
  let component: NovoSuportePage;
  let fixture: ComponentFixture<NovoSuportePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NovoSuportePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
