import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  readonly services = [
    {
      icon: 'fa-solid fa-table-columns',
      title: 'Enterprise CRM development',
      description: 'Production CRM supporting the full customer cycle: customer management, lead intake, appointments, workshop operations and job cards, quotations, follow-up and customer retention, with service reminders, customer recall, lost customer tracking and WhatsApp campaigns.'
    },
    {
      icon: 'fa-solid fa-plug',
      title: 'PHP REST APIs and integrations',
      description: 'CodeIgniter 4 REST API backend on MySQL, returning JSON to an Angular 15 frontend, integrated with WhatsApp Cloud API, Firebase Cloud Messaging, AWS S3, OpenAI and Yeastar PBX using PHP cURL, and secured with JWT authentication and role-based access control.'
    },
    {
      icon: 'fa-solid fa-server',
      title: 'Deployment and production support',
      description: 'Deploy and support backend releases on Linux-based AWS EC2 servers, configure Apache mod_rewrite rules, run scheduled jobs with cron, and manage separate live and test environments while troubleshooting live issues.'
    }
  ];
}
