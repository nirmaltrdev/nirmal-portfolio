import { Component, computed, signal } from '@angular/core';
import { GlossIconComponent } from '../gloss-icon/gloss-icon.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [GlossIconComponent],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  /** The stack drawn in the hero, top to bottom. Tech names come from the resume. */
  readonly layers = [
    { key: 'ui', name: 'Frontend', tech: 'Angular, TypeScript', top: ['#ffffff', '#b9bbc6'], side: ['#5d5f6a', '#a3a5b0'] },
    { key: 'api', name: 'API', tech: 'PHP, CodeIgniter 4', top: ['#d9dae0', '#80828e'], side: ['#33353e', '#686a76'] },
    { key: 'svc', name: 'Services', tech: 'Java, Spring Boot', top: ['#a3a5b0', '#565864'], side: ['#1f2027', '#40424c'] },
    { key: 'db', name: 'Database', tech: 'MySQL', top: ['#a9abff', '#5558e8'], side: ['#23237a', '#4346c8'] }
  ];

  /** Tower tilt in degrees, following the mouse across the hero. */
  private readonly rx = signal(0);
  private readonly ry = signal(0);

  readonly transform = computed(
    () => `perspective(900px) rotateX(${this.rx().toFixed(2)}deg) rotateY(${this.ry().toFixed(2)}deg)`
  );

  private readonly reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  tilt(event: PointerEvent): void {
    if (this.reduceMotion || event.pointerType !== 'mouse') return;
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    this.ry.set(x * 16);
    this.rx.set(-y * 12);
  }

  resetTilt(): void {
    this.rx.set(0);
    this.ry.set(0);
  }
}
