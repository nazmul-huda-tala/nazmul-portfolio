
import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.html',
  styleUrl: './education.scss'
})
export class Education {
  educationList = [
    {
      degree: 'Fazil Pass',
      institution: 'Islamic Arabic University',
      year: '2023',
      result: 'CGPA 3.92 / 5.00',
      description: 'Completed Fazil Pass degree.'
    },
    {
      degree: 'Alim',
      institution: 'Madrasah Education',
      year: '2020',
      result: 'GPA 4.07 / 5.00',
      description: 'Completed Alim level education.'
    },
    {
      degree: 'Dakhil - Science',
      institution: 'Madrasah Education',
      year: '2018',
      result: 'GPA 4.33 / 5.00',
      description: 'Completed Dakhil in Science group.'
    }
  ];
}
