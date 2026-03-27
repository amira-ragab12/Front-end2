import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../core/services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {constructor(private _router:Router,private _authService:AuthService){}
  loginForm:FormGroup = new FormGroup({
    email:new FormControl(''),
    password:new FormControl('')
  })

  onSubmit(){
    this._authService.login(this.loginForm.value).subscribe(res =>{
      console.log(res)
    })
  }
    cancel(){
    this._router.navigate(['home']);
    }}
