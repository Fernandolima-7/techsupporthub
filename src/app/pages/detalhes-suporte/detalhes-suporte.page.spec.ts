import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalhesSuportePage } from './detalhes-suporte.page';

describe('DetalhesSuportePage', () => {
  let component: DetalhesSuportePage;
  let fixture: ComponentFixture<DetalhesSuportePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalhesSuportePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
