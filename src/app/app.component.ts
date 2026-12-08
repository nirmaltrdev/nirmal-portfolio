import { Component, HostListener } from '@angular/core';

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
  readonly links = [
    { id: 'hero', label: 'Home', icon: 'fa-solid fa-house' },
    { id: 'about', label: 'About', icon: 'fa-solid fa-user' },
    { id: 'projects', label: 'Projects', icon: 'fa-solid fa-layer-group' },
    { id: 'experience', label: 'Experience', icon: 'fa-solid fa-briefcase' },
    { id: 'skills', label: 'Skills', icon: 'fa-solid fa-code' },
    { id: 'education', label: 'Education', icon: 'fa-solid fa-graduation-cap' },
    { id: 'contact', label: 'Contact', icon: 'fa-solid fa-envelope' }
  ];

  /** The top nav shows the main sections; the mobile menu shows all of them. */
  readonly navLinks = this.links.filter(l => ['about', 'projects', 'experience', 'skills'].includes(l.id));

  private readonly sections = ['hero', 'about', 'projects', 'experience', 'skills', 'services', 'education', 'contact'];

  /** Browser UI colour (<meta name="theme-color">). Matches --canvas in styles.css. */
  private static readonly THEME_COLORS = { dark: '#0a0a0c', light: '#f1f1f3' };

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
    // "What I do" has no nav link of its own: keep Skills lit while it is on screen
    this.activeSection = current === 'services' ? 'skills' : current;
  }

  /**
   * The inline script in index.html already applied the right theme before Angular booted
   * (the saved choice, else dark). Mirror it here.
   */
  private checkSavedTheme(): void {
    if (typeof document === 'undefined') return;
    this.isLightTheme = document.documentElement.classList.contains('light-theme');
    this.applyTheme(this.isLightTheme);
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
