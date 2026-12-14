import { TestBed } from '@angular/core/testing';
import { TaskForm } from './task-form';

describe('TaskForm', () => {
  it('emite el texto y limpia el campo al hacer clic', () => {
    const fixture = TestBed.createComponent(TaskForm);
    fixture.detectChanges();
    let emitted = '';
    fixture.componentInstance.added.subscribe(v => emitted = v);
    const el: HTMLElement = fixture.nativeElement;
    const box = el.querySelector('input')!;
    box.value = 'Comprar pan';
    el.querySelector('button')!.click();
    expect(emitted).toBe('Comprar pan');
    expect(box.value).toBe('');
  });
});