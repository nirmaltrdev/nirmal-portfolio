import { Component, inject, DestroyRef, HostListener, ChangeDetectorRef } from '@angular/core';

import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { ServicesComponent } from './components/services/services.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';

/** Months since January 2021, the start of the career timeline. */
function monthIndex(year: number, month: number): number {
  return (year - 2021) * 12 + (month - 1);
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    ProjectsComponent,
    EducationComponent,
    ServicesComponent,
    ContactComponent,
    FooterComponent,
    ChatbotComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private destroyRef = inject(DestroyRef);
  private cdr = inject(ChangeDetectorRef);

  readonly links = [
    { id: 'hero', label: 'Home', icon: 'fa-solid fa-house' },
    { id: 'about', label: 'About', icon: 'fa-solid fa-user' },
    { id: 'projects', label: 'Projects', icon: 'fa-solid fa-layer-group' },
    { id: 'experience', label: 'Experience', icon: 'fa-solid fa-briefcase' },
    { id: 'skills', label: 'Skills', icon: 'fa-solid fa-code' },
    { id: 'education', label: 'Education', icon: 'fa-solid fa-graduation-cap' },
    { id: 'contact', label: 'Contact', icon: 'fa-solid fa-envelope' }
  ];

  private readonly sections = ['hero', 'about', 'projects', 'experience', 'skills', 'services', 'education', 'contact'];

  /** Browser UI colour (<meta name="theme-color">). Matches --canvas in styles.css. */
  private static readonly THEME_COLORS = { dark: '#0e0e0e', light: '#ededeb' };

  // ----- Career timeline in the top bar (January 2021 to today) -----
  private readonly now = new Date();
  private readonly span = monthIndex(this.now.getFullYear(), this.now.getMonth() + 1) + 1;
  private pct = (m: number) => Math.min(100, Math.max(0, (m / this.span) * 100));

  readonly today = this.now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  readonly degreeAt = this.pct(monthIndex(2021, 6));
  readonly segments = [
    { label: 'Bitbridge', range: 'July 2022 to February 2023', start: monthIndex(2022, 7), end: monthIndex(2023, 2), current: false },
    { label: 'LogicInfeel · now', range: 'February 2023 to now', start: monthIndex(2023, 2), end: this.span, current: true }
  ].map(s => ({ ...s, left: this.pct(s.start), width: this.pct(s.end) - this.pct(s.start) }));

  isLightTheme = false;
  activeSection = 'hero';
  isMobileMenuOpen = false;

  constructor() {
    this.checkSavedTheme();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isMobileMenuOpen = false;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    let current = 'hero';
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) current = id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
    // "What I do" has no rail button of its own: keep Skills lit while it is on screen
    this.activeSection = current === 'services' ? 'skills' : current;
  }

  /**
   * The inline script in index.html already applied the right theme before Angular booted
   * (saved choice, else the OS preference). Mirror it here and keep following the OS setting
   * until the visitor makes an explicit choice.
   */
  private checkSavedTheme(): void {
    if (typeof document === 'undefined') return;
    this.isLightTheme = document.documentElement.classList.contains('light-theme');
    this.applyTheme(this.isLightTheme);

    if (typeof window === 'undefined' || !window.matchMedia) return;
    const systemLight = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = (e: MediaQueryListEvent) => {
      if (this.getSavedTheme()) return; // an explicit choice wins over the OS setting
      this.isLightTheme = e.matches;
      this.applyTheme(this.isLightTheme);
      this.cdr.markForCheck();
    };
    systemLight.addEventListener?.('change', onSystemChange);
    this.destroyRef.onDestroy(() => systemLight.removeEventListener?.('change', onSystemChange));
  }

  toggleTheme(): void {
    this.isLightTheme = !this.isLightTheme;
    this.applyTheme(this.isLightTheme);
    try {
      localStorage.setItem('theme', this.isLightTheme ? 'light' : 'dark');
    } catch {
      /* storage unavailable (private mode): the theme still switches for this visit */
    }
  }

  private getSavedTheme(): string | null {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }

  /** Apply the theme class to <html> and <body> and sync the browser UI colour. */
  private applyTheme(light: boolean): void {
    for (const el of [document.documentElement, document.body]) {
      el.classList.toggle('light-theme', light);
      el.classList.toggle('dark-theme', !light);
    }
    document.documentElement.style.backgroundColor = '';
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', light ? AppComponent.THEME_COLORS.light : AppComponent.THEME_COLORS.dark);
  }

  scrollTo(sectionId: string, event?: Event): void {
    event?.preventDefault(); // links keep a real href for keyboard / no-JS use
    this.activeSection = sectionId;
    this.isMobileMenuOpen = false;
    const el = document.getElementById(sectionId);
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}
