import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { trigger, style, animate, transition } from '@angular/animations';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [MatCardModule,CommonModule,MatToolbarModule,MatIconModule,MatButtonModule,RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class LandingComponent {
  features = [
  {
    icon: 'check_circle',
    title: '100% Free',
    description: 'No subscriptions, no ads. Manage your tasks without limits or fees.'
  },
  {
    icon: 'speed',
    title: 'Fast & Simple',
    description: 'Clean interface and intuitive design. Add, edit, or complete tasks in seconds.'
  },
  {
    icon: 'cloud_done',
    title: 'Cloud Synced',
    description: 'Your tasks are safe and accessible from any device, anytime.'
  },
  {
    icon: 'dark_mode',
    title: 'Dark Mode',
    description: 'Enjoy a modern look with light or dark themes, your choice.'
  },
  {
    icon: 'lock',
    title: 'Secure',
    description: 'Your data is protected with secure authentication and encrypted storage.'
  } 
];
}
