import { Component, input, output } from '@angular/core';
import { Task } from './tasks.service';

@Component({
  selector: 'app-task-list',
  template: `
    <ul>
      @for (t of tasks(); track t.id) {
        <li>
          <input type="checkbox" [checked]="t.done" (change)="toggled.emit(t.id)">
          <span [class.done]="t.done">{{ t.title }}</span>
          <button (click)="removed.emit(t.id)">Borrar</button>
        </li>
      } @empty {
        <li>No hay tareas</li>
      }
    </ul>
  `,
  styles: `.done { text-decoration: line-through; }`,
})
export class TaskList {
  readonly tasks = input.required<Task[]>();
  readonly toggled = output<number>();
  readonly removed = output<number>();
}