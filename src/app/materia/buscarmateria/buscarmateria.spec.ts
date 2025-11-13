import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Buscarmateria } from './buscarmateria';

describe('Buscarmateria', () => {
  let component: Buscarmateria;
  let fixture: ComponentFixture<Buscarmateria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Buscarmateria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Buscarmateria);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
