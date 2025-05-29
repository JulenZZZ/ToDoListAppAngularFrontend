import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { AuthService } from "../../../services/auth.service";
import { Router } from "@angular/router";
import { MatError, MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'login-component',
    imports: [ReactiveFormsModule,MatFormField,MatLabel,MatError,CommonModule,MatInputModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{
    loginForm!:FormGroup;

    constructor(private authService: AuthService, private router: Router,
        private formBuilder: FormBuilder
    ){}

    ngOnInit(): void{
        this.loginForm = this.formBuilder.group({
            email: [null, [Validators.email, Validators.required]],
            password: [null, [Validators.required, Validators.minLength(6)]]
        });
    }

    onSubmit(): void{

        const loginData = this.loginForm.value;

        if(this.loginForm.valid){
            this.authService.login(loginData).subscribe({
                next: () => {
                console.log(this.authService.getToken())
                alert('Account registered. You can login.')
                this.router.navigate(['/task']);
                },
                error: (err) => {
                console.error('Error login in:', err)
                alert('Error login in. Try again.')
                }
            })
        }
    }
}
