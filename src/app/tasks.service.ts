import { Injectable, computed, signal } from '@angular/core';

export interface Task { id: number; title: string; done: boolean; }

@Injectable({ providedIn: 'root' })
export class TasksService {
  private nextId = 1;
  readonly tasks = signal<Task[]>([]);
  readonly pending = computed(() => this.tasks().filter(t => !t.done).length);

  add(title: string): void {
    const clean = title.trim();
    if (!clean) return;
    this.tasks.update(list => [...list, { id: this.nextId++, title: clean, done: false }]);
  }

  toggle(id: number): void {
    this.tasks.update(list => list.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  remove(id: number): void {
    this.tasks.update(list => list.filter(t => t.id !== id));
  }
  clear(): void { this.tasks.set([]); }
  total(): number { return this.tasks().length; }
  first(): Task | undefined { return this.tasks()[0]; }
  titles(): string[] { return this.tasks().map(t => t.title); }
  completed(): Task[] { return this.tasks().filter(t => t.done); }
  find(id: number): Task | undefined { return this.tasks().find(t => t.id === id); }
}