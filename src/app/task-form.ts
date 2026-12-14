import { Component, output } from '@angular/core';

@Component({
  selector: 'app-task-form',
  template: `
    <input #box placeholder="Nueva tarea" (keyup.enter)="send(box)">
    <button (click)="send(box)">Añadir</button>
  `,
})
export class TaskForm {
  readonly added = output<string>();

  send(box: HTMLInputElement): void {
    this.added.emit(box.value);
    box.value = '';
  }
}