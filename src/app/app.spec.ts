import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('añade una tarea desde la pantalla', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    el.querySelector('input')!.value = 'Entregar práctica';
    el.querySelector('button')!.click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Entregar práctica');
    expect(el.textContent).toContain('Pendientes: 1');
  });
});