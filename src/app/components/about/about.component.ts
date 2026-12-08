import { Component, signal } from '@angular/core';
import { GlossIconComponent } from '../gloss-icon/gloss-icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [GlossIconComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  readonly path = [
    { title: 'Software Engineer, LogicInfeel', meta: 'Feb 2023 – present', now: true },
    { title: 'Software Engineer, Bitbridge Technologies', meta: 'Jul 2022 – Feb 2023', now: false },
    { title: 'B.Tech, Computer Science and Engineering', meta: 'APJ Abdul Kalam Technological University, 2021', now: false }
  ];

  /** From requirement analysis to production support, in the order the work happens. */
  readonly steps = [
    {
      title: 'Requirements',
      text: 'I work directly with client stakeholders on requirements, testing and production issues.'
    },
    {
      title: 'Architecture',
      text: 'I design and maintain the MySQL databases across two production environments. I also audited both production backend codebases and planned a shared core with environment-specific modules.'
    },
    {
      title: 'Build',
      text: 'Angular 15 frontend with reactive forms and NgRx, on a CodeIgniter 4 REST API tested and documented with Postman and secured with JWT and role-based access control.'
    },
    {
      title: 'Deploy and support',
      text: 'Releases go to Linux servers on AWS EC2 over SSH. I keep live and test environments apart, run cron jobs, and troubleshoot live issues.'
    }
  ];

  readonly stepIndex = signal(0);

  readonly architectureNodes = [
    { name: 'Angular 15 and TypeScript', desc: 'CRM frontend that consumes the JSON REST API' },
    { name: 'CodeIgniter 4 REST API (PHP)', desc: 'JSON backend with JWT authentication and role-based access control' },
    { name: 'Java and Spring Boot', desc: 'Inspection module: reports linked to job cards, PDFs and expiring share links' },
    { name: 'MySQL', desc: 'Two production environments and a shared common database' },
    { name: 'AWS EC2 and AWS S3', desc: 'Linux, Apache and cron on EC2; media and PDF storage on S3' },
    { name: 'External integrations', desc: 'WhatsApp Cloud API, Firebase, OpenAI, Yeastar PBX' }
  ];
}
