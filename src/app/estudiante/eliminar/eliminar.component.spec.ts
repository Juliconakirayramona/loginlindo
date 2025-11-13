import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EliminarComponentEstudiante } from './eliminar.component';

describe('EliminarComponent', () => {
  let component: EliminarComponentEstudiante;
  let fixture: ComponentFixture<EliminarComponentEstudiante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarComponentEstudiante]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EliminarComponentEstudiante);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
