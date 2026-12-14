import { TestBed } from '@angular/core/testing';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  let service: TasksService;
  beforeEach(() => { service = TestBed.inject(TasksService); });

  it('añade una tarea sin espacios sobrantes', () => {
    service.add('  Estudiar  ');
    expect(service.tasks()).toEqual([{ id: 1, title: 'Estudiar', done: false }]);
  });

  it('ignora un texto vacío', () => {
    service.add('   ');
    expect(service.tasks()).toEqual([]);
  });

  it('marca, cuenta pendientes y borra', () => {
    service.add('A');
    service.add('B');
    service.toggle(1);
    expect(service.pending()).toBe(1);
    service.remove(1);
    expect(service.tasks().map(t => t.title)).toEqual(['B']);
  });
});