
import { Component } from '@angular/core';

@Component({
  selector: 'app-development-process',
  standalone: true,
  templateUrl: './development-process.html',
  styleUrl: './development-process.scss'
})
export class DevelopmentProcess {
  steps = [
    {
      number: '01',
      title: 'Requirement Analysis',
      description: 'Understand the problem, identify requirements and define the project goals.',
      icon: '🔍'
    },
    {
      number: '02',
      title: 'Planning & Design',
      description: 'Plan the application structure, database design and development approach.',
      icon: '📝'
    },
    {
      number: '03',
      title: 'Development',
      description: 'Build application features using suitable programming languages and frameworks.',
      icon: '💻'
    },
    {
      number: '04',
      title: 'Testing & Debugging',
      description: 'Test application functionality, identify errors and improve code quality.',
      icon: '🧪'
    },
    {
      number: '05',
      title: 'Improvement',
      description: 'Review the implementation and improve the application through continuous learning.',
      icon: '🚀'
    }
  ];
}
