import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  /** Layers of the production CRM, from what the user sees down to the services it calls. */
  readonly architectureNodes = [
    { name: 'Angular 15 and TypeScript', desc: 'CRM frontend that consumes the JSON REST API' },
    { name: 'CodeIgniter 4 REST API (PHP)', desc: 'JSON backend with JWT authentication and role-based access control' },
    { name: 'MySQL', desc: 'Two production environments and a shared common database' },
    { name: 'AWS EC2 and AWS S3', desc: 'Linux, Apache and cron on EC2; media and PDF storage on S3' },
    { name: 'External integrations', desc: 'WhatsApp Cloud API, Firebase, OpenAI, Yeastar PBX' }
  ];
}
