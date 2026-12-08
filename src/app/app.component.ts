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
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  /** Every section in page order, for the scroll spy (some have no nav link). */
  private readonly sections = ['hero', 'about', 'services', 'projects', 'experience', 'skills', 'education', 'contact'];

  /** Browser UI colour (<meta name="theme-color">). Matches --ground in styles.css. */
  private static readonly THEME_COLORS = { dark: '#0f1b30', light: '#e6eaee' };

  isLightTheme = false;
  activeSection = 'hero';
  scrolled = false;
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
    this.scrolled = window.scrollY > 8;

    let current = 'hero';
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) current = id;
    }
    // At the very bottom the last section may be too short to reach the top of the window
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
    this.activeSection = current;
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
    // Move keyboard focus to the section so the next Tab continues from there
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}
