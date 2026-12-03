import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';

interface Question {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-help',
  imports: [MatExpansionModule, MatIconModule],
  template: `
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">help</mat-icon> Help</h1>
      <mat-accordion>
        @for (item of questions; track item.question) {
          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>{{ item.question }}</mat-panel-title>
            </mat-expansion-panel-header>
            <p>{{ item.answer }}</p>
          </mat-expansion-panel>
        }
      </mat-accordion>
      <p class="hint">
        Something else? Contact the author at
        <a href="https://jzulaika.com" target="_blank" rel="noopener noreferrer">jzulaika.com</a>.
      </p>
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HelpComponent {
  protected readonly questions: Question[] = [
    {
      question: 'How do I add a task?',
      answer: 'Open Tasks, write a title (and an optional description) in the bar at the bottom and press Enter or the add button.'
    },
    {
      question: 'How do I complete or edit a task?',
      answer: 'Press the pencil on a task, change the title or description, tick "Completed" and save. Completed tasks move to the right column.'
    },
    {
      question: 'How do I set a due date?',
      answer: 'Pick a date in the "Due date" field when you add a task, or later in the edit dialog (the cross removes it). Pending tasks are sorted by due date, and overdue ones are marked in red. Analytics shows how many are overdue or due today.'
    },
    {
      question: 'How do I delete a task?',
      answer: 'Press the bin on the task. You have 5 seconds to press "Undo" in the message at the bottom to get it back.'
    },
    {
      question: 'How do I find a task?',
      answer: 'Type in the search box above your tasks, or press "/" to jump to it. It matches titles and descriptions, ignoring accents and capitals. Press Escape to clear it.'
    },
    {
      question: 'Why was I logged out?',
      answer: 'For security, a session lasts one hour. Log in again to continue; your tasks are saved.'
    },
    {
      question: 'What password can I use?',
      answer: 'At least 6 characters, with an uppercase letter, a lowercase letter, a number and a symbol.'
    },
    {
      question: 'How do I switch to dark mode?',
      answer: 'Use the moon button in the top bar or the switch in Settings. By default the app follows your system setting.'
    }
  ];
}
