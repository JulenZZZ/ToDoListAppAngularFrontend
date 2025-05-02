import { Component,ChangeDetectionStrategy } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'cards-component',
  imports: [MatCardModule,MatListModule,MatIconModule],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class CardsComponent {
  title = 'cards component';
}
