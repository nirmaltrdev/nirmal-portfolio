import { Component, inject, signal } from '@angular/core';
import { PortfolioDataService, Experience } from '../../services/portfolio-data.service';

type Job = Experience & { tech: string[] };

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  private data = inject(PortfolioDataService);

  /** How many points each job shows before "Show all". */
  readonly previewCount = 5;

  /** The SQL speed-up gets the chart; the rest are listed. */
  readonly featured = this.data.achievements[0];
  readonly otherAchievements = this.data.achievements.slice(1);

  readonly experiences: Job[] = this.data.experiences.map(exp => ({
    ...exp,
    tech: exp.company.toLowerCase().includes('logicinfeel')
      ? ['CodeIgniter 4', 'PHP', 'MySQL', 'Angular 15', 'AWS EC2', 'AWS S3', 'Apache', 'Linux', 'cron', 'WhatsApp Cloud API', 'OpenAI', 'Yeastar PBX']
      : exp.company.toLowerCase().includes('bitbridge')
        ? ['REST APIs', 'Agile']
        : []
  }));

  private open = signal<ReadonlySet<number>>(new Set());

  isOpen(i: number): boolean {
    return this.open().has(i);
  }

  toggle(i: number): void {
    const next = new Set(this.open());
    if (next.has(i)) next.delete(i);
    else next.add(i);
    this.open.set(next);
  }

  visiblePoints(job: Job, i: number): string[] {
    return this.isOpen(i) ? job.description : job.description.slice(0, this.previewCount);
  }
}
