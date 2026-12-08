
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  skills = [
    { name: 'Java', level: 'Basic', percentage: 40, category: 'Backend' },
    { name: 'Spring Boot', level: 'Basic', percentage: 35, category: 'Backend' },
    { name: 'REST API', level: 'Basic', percentage: 35, category: 'Backend' },
    { name: 'SQL', level: 'Basic', percentage: 40, category: 'Database' },
    { name: 'PostgreSQL', level: 'Basic', percentage: 40, category: 'Database' },
    { name: 'Oracle', level: 'Training Exposure', percentage: 30, category: 'Database' },
    { name: 'Angular', level: 'Basic', percentage: 35, category: 'Frontend' },
    { name: 'TypeScript', level: 'Basic', percentage: 35, category: 'Frontend' },
    { name: 'HTML & SCSS', level: 'Basic', percentage: 45, category: 'Frontend' },
    { name: 'Android', level: 'Basic', percentage: 35, category: 'Mobile' },
    { name: 'Flutter', level: 'Basic', percentage: 30, category: 'Mobile' }
  ];
}
