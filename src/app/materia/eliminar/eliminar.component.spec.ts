import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EliminarComponentMateria } from './eliminar.component';

describe('EliminarComponent', () => {
  let component: EliminarComponentMateria;
  let fixture: ComponentFixture<EliminarComponentMateria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarComponentMateria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EliminarComponentMateria);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
