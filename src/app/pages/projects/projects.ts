
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects = [
    {
      name: 'HisabAI / HisabKhata',
      category: 'Business Management',
      description:
        'A learning project focused on small business management concepts and exploring backend and frontend integration.',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Angular'],
      status: 'Learning Project',
      icon: '📊'
    },
    {
      name: 'FoodLoop BD',
      category: 'Android Application',
      description:
        'A food-sharing application concept developed as a learning project to explore Android development and Firebase.',
      technologies: ['Java', 'Android', 'Firebase'],
      status: 'Learning Project',
      icon: '🍱'
    },
    {
      name: 'FirebaseChatApp',
      category: 'Chat Application',
      description:
        'A chat application learning project focused on understanding Firebase integration and mobile application development.',
      technologies: ['Android', 'Firebase'],
      status: 'Learning Project',
      icon: '💬'
    }
  ];
}
