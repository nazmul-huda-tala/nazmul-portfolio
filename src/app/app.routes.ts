
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home),
    title: 'Home | Nazmul Huda'
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About),
    title: 'About | Nazmul Huda'
  },
  {
    path: 'skills',
    loadComponent: () =>
      import('./pages/skills/skills').then(m => m.Skills),
    title: 'Skills | Nazmul Huda'
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects').then(m => m.Projects),
    title: 'Projects | Nazmul Huda'
  },
  {
    path: 'education',
    loadComponent: () =>
      import('./pages/education/education').then(m => m.Education),
    title: 'Education | Nazmul Huda'
  },
  {
    path: 'training',
    loadComponent: () =>
      import('./pages/training/training').then(m => m.Training),
    title: 'Training | Nazmul Huda'
  },

{
  path: 'development-process',
  loadComponent: () =>
    import('./pages/development-process/development-process')
      .then(m => m.DevelopmentProcess),
  title: 'Development Process | Nazmul Huda'
},

  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then(m => m.Contact),
    title: 'Contact | Nazmul Huda'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
