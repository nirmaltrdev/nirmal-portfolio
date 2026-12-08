import { Component } from '@angular/core';

interface Crate {
  id: string;
  label: string;
  icon: string;
  tone: 'cream' | 'blue' | 'navy' | 'yellow' | 'white';
}

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  readonly crates: Crate[] = [
    { id: 'projects', label: 'Projects', icon: 'fa-solid fa-layer-group', tone: 'cream' },
    { id: 'experience', label: 'Experience', icon: 'fa-solid fa-briefcase', tone: 'navy' },
    { id: 'skills', label: 'Stack', icon: 'fa-solid fa-code', tone: 'blue' },
    { id: 'education', label: 'Education', icon: 'fa-solid fa-graduation-cap', tone: 'white' },
    { id: 'contact', label: 'Say hello', icon: 'fa-solid fa-envelope', tone: 'yellow' }
  ];

  go(id: string, event: Event): void {
    event.preventDefault(); // the href still works without JS
    const el = document.getElementById(id);
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}
