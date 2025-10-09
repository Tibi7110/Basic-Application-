import { Component, NgModuleRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Password } from 'primeng/password';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
 
  loginForm! :FormGroup;
  submitted = false;
  constructor (private fb: FormBuilder, private router: Router) {}

  
  ngOnInit(): void {

    localStorage.removeItem('loginToken')

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  
  onSubmit(): void {

    //this.submitted = true
    if (this.loginForm.valid) {
      localStorage.setItem("basket", JSON.stringify([]));
      localStorage.setItem("loginToken", 'Token')
      this.router.navigate(['home'])
    }
  }

}
