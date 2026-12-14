import { TestBed } from '@angular/core/testing';
import { TaskList } from './task-list';

describe('TaskList', () => {
  it('pinta las tareas y avisa al marcar y borrar', async () => {
    const fixture = TestBed.createComponent(TaskList);
    fixture.componentRef.setInput('tasks', [{ id: 7, title: 'Leer', done: true }]);
    await fixture.whenStable();
    const ids: number[] = [];
    fixture.componentInstance.toggled.subscribe(id => ids.push(id));
    fixture.componentInstance.removed.subscribe(id => ids.push(id));
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('span.done')?.textContent).toContain('Leer');
    el.querySelector('input')!.click();
    el.querySelector('button')!.click();
    expect(ids).toEqual([7, 7]);
  });
});