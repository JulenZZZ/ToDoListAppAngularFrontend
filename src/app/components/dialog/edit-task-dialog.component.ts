import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import {  FormBuilder, FormGroup,ReactiveFormsModule,Validator, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { Task } from '../../models/task';
import { MatError, MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatCheckbox } from '@angular/material/checkbox';
import { TaskService } from '../../services/task.service';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-edit-task-dialog',
  imports: [  MatDialogActions,MatDialogContent, MatFormField,MatLabel,MatError,MatCheckbox ,ReactiveFormsModule,MatInputModule,
    MatIcon,MatButtonModule
   ],
  templateUrl: './edit-task-dialog.component.html',
  styleUrl: './edit-task-dialog.component.scss'
})
export class EditTaskDialogComponent implements OnInit {
  editForm!:FormGroup;
  updatedTask!: Task;

  constructor(private taskService: TaskService, private formBuilder: FormBuilder, private cd: ChangeDetectorRef,
    private dialogRef: MatDialogRef<EditTaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Task
  ){
    this.updatedTask= {
      id: this.data.id ,
      title:this.data.title,
      description:this.data.description,
      completed:this.data.completed,
      userId: this.data.userId
    };
    this.editForm = this.formBuilder.group({
      title: [this.updatedTask.title,[ Validators.required,Validators.maxLength(100)]],
      description: [this.updatedTask.description, [Validators.maxLength(400)]],
      completed: [this.updatedTask.completed]
    })
  }

    
  
  ngOnInit(): void{
    this.taskService.getTaskById(this.updatedTask.id).subscribe(task => {
      this.updatedTask = task;
      this.editForm.patchValue(task);
      this.cd.detectChanges();
    });
  }
  

  onSubmit(): void{
    if (this.editForm.valid) {

      const updatedTask: Task = {
      id: this.updatedTask.id,
      ...this.editForm.value,
      userId: this.updatedTask.userId
    };



      const cleanedTask = {
        id: updatedTask.id,
        title: updatedTask.title ?? '',
        description: updatedTask.description ?? '',
        completed: updatedTask.completed ?? false,
        userId: updatedTask.userId ?? ''  // si es necesario
      };
      console.log('Task enviada al backend:', JSON.stringify(cleanedTask));

      this.taskService.editTask(cleanedTask.id, cleanedTask).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => {
          this.dialogRef.close(false);
          console.error('Error al actualizar la tarea:', err)
        }
      });
  }
  }

  onCancel(): void{
    this.dialogRef.close();
  }

}
