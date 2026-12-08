
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  email = 'nazmulhudatala@gmail.com';
  phone = '+8801914171959';
  location = 'Satkhira, Bangladesh';

  get mailtoLink(): string {
    return `mailto:${this.email}`;
  }

  get phoneLink(): string {
    return `tel:${this.phone}`;
  }
}
