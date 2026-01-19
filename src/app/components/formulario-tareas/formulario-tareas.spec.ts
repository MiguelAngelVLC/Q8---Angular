import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioTareas } from './formulario-tareas';

describe('FormularioTareas', () => {
  let component: FormularioTareas;
  let fixture: ComponentFixture<FormularioTareas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioTareas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioTareas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
