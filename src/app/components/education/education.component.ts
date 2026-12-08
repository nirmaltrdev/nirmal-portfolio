import { Component, inject } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {
  private data = inject(PortfolioDataService);

  readonly education = this.data.education;
  readonly certifications = this.data.certifications;
  readonly publications = this.data.publications;
  readonly memberships = this.data.memberships;
}
