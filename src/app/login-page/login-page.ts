import {Component, inject, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UserService} from '../utils/user.service';
import {Router} from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage implements OnInit {
  http = inject(HttpClient);
  userService = inject(UserService);
  router = inject(Router);
  identifier!: HTMLInputElement;
  password!: HTMLInputElement;
  errorPanel!: HTMLElement;

  ip = import.meta.env["NG_APP_IP"];

  ngOnInit() {
    this.identifier = <HTMLInputElement>document.getElementById('account_identifier')
    this.password = <HTMLInputElement>document.getElementById('account_password')
    this.errorPanel = <HTMLElement>document.getElementById('error_message_panel');
  }

  submit() {
    this.http.post(`http://${this.ip}:3000/login`, {identifier: this.identifier.value, password: this.password.value}).subscribe({
      next: (data: any) => {
        this.userService.setUser(data.name, data.uuid, data.email, data.password);
        this.router.navigate(['/']);
      },
      error: err => {
        console.log(err);
        this.errorPanel!!.style.opacity = '1';
        this.errorPanel!!.innerText = err.error.message;
        setTimeout(() => { this.errorPanel!!.style.opacity = '' }, 5000);
      }
    });
  }

  loginGuest() {
    this.userService.setGuest();
    this.router.navigate(['/']);
  }

  createAccount() {
    this.router.navigate(['/createaccount']);
  }
}
