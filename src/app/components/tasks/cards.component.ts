import { Component,ChangeDetectionStrategy, OnInit,ChangeDetectorRef  } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { EditTaskDialogComponent } from '../dialog/edit-task-dialog.component';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'cards-component',
  imports: [
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormField,
    MatInputModule,
    MatDividerModule,
    FormsModule,
    CommonModule,
    MatTooltipModule
  ], 
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class CardsComponent implements OnInit {
  title = 'cards component';
  newTaskTitle: string = '';
  newTaskDescription: string = '';

  tasks: Task[]= [];
  completedTasks: Task[] = [];
  incompletedTasks: Task[] = [];

  constructor(private authService: AuthService, private taskService: TaskService, private router: Router, 
    private route: ActivatedRoute, private matDialog: MatDialog, private cd: ChangeDetectorRef){}

  ngOnInit(): void{
    console.log(this.authService.isAuthenticated());
    this.loadTasks();
  }

  getTasksFromUser(){
    return this.taskService.getTasksByUser().subscribe({
      next: (data) => {
        this.tasks = data
      },
      error: (error) => console.log('Error loading tasks: ', error)
    })
  }

  eraseTask(id: number){
    return this.taskService.deleteTask(id).subscribe({
      next: (data) =>{ 
        console.log('Task deleted.',data);
        this.loadTasks();
      },
      error: (err) => console.error('Error deleting task: ',err)
    })
  }

  loadTasks(): void {
    this.taskService.getTasksByUser().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.splitTasks();
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error loading tasks:', err);
      }
    });
  }

  openEditDialog(idTask: number){
    const dialogRef = this.matDialog.open(EditTaskDialogComponent, {
      width: '400px',
      data: { id: idTask}
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('result:', result);
      if (result === true) {
        console.log('Task updated correctly.');
        this.loadTasks();
      } else {
        console.warn('El resultado del diálogo no tiene un id válido o es null/undefined');
      }
    });
  }

  splitTasks(): void{
      this.incompletedTasks = this.tasks.filter(t => !t.completed );
      this.completedTasks = this.tasks.filter(t => t.completed );
  } 

  createTask(): void {

  if (!this.newTaskTitle.trim() ) {
    return;
  }


  const newTask: Task = {
    id: 0, // el backend debe asignar el ID
    title: this.newTaskTitle.trim(),
    description: this.newTaskDescription.trim(),
    completed: false,
    userId: '' // se asigna en backend por el token JWT
  };

  this.taskService.createTask(newTask).subscribe({
    next: (createdTask) => {
      this.tasks.unshift(createdTask); // añade al inicio
      this.newTaskTitle = ''; // limpia input
      this.newTaskDescription = '';
      this.loadTasks();
    },
    error: (err) => {
      console.error('Error creando tarea:', err);
    }
  });
}
}
