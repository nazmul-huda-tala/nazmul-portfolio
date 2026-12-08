
import { Component } from '@angular/core';

@Component({
  selector: 'app-training',
  standalone: true,
  templateUrl: './training.html',
  styleUrl: './training.scss'
})
export class Training {
  technologies = [
    { name: 'Java', category: 'Programming' },
    { name: 'Spring Boot', category: 'Backend Development' },
    { name: 'Angular', category: 'Frontend Development' },
    { name: 'Android', category: 'Mobile Development' },
    { name: 'Flutter', category: 'Mobile Development' },
    { name: 'Oracle', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' }
  ];
}
