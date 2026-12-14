import { Component, inject } from '@angular/core';
import { TaskForm } from './task-form';
import { TaskList } from './task-list';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList],
  template: `
    <h1>Mis tareas</h1>
    <app-task-form (added)="service.add($event)" />
    <app-task-list [tasks]="service.tasks()"
      (toggled)="service.toggle($event)" (removed)="service.remove($event)" />
    <p>Pendientes: {{ service.pending() }}</p>
  `,
})
export class App {
  readonly service = inject(TasksService);
  prueba = variableQueNoExiste;   
}