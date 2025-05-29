import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { AuthService } from "../../../services/auth.service";
import { Router } from "@angular/router";
import { MatError, MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'register-component',
    imports: [ReactiveFormsModule,MatFormField,MatLabel,MatError,CommonModule,MatInputModule],
    templateUrl: './register.component.html',
    styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit{
    registerForm!:FormGroup;

    constructor(private authService: AuthService, private router: Router,
        private formBuilder: FormBuilder
    ){}

    ngOnInit(): void{
        this.registerForm = this.formBuilder.group({
            name: [null, [Validators.required]],
            email: [null, [Validators.email, Validators.required]],
            password: [null, [Validators.required, Validators.minLength(6),
                Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/)]]
        });
    }

    onSubmit(): void{

        const registerData = this.registerForm.value;

        if(this.registerForm.valid){
            this.authService.register(registerData).subscribe({
                next: () => {
                alert('Account registered. You can login.')
                this.router.navigate(['/login']);
                },
                error: (err) => {
                console.error('Error registering new account:', err)
                alert('Error registering new account. Try again.')
                }
            })
        }
    }
}
