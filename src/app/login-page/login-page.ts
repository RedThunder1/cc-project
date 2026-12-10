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

  ngOnInit() {
    this.identifier = <HTMLInputElement>document.getElementById('account_identifier')
    this.password = <HTMLInputElement>document.getElementById('account_password')
  }

  submit() {
    this.http.post('http://3.92.75.109:3000/login', {identifier: this.identifier.value, password: this.password.value}).subscribe(data => console.log(data));
  }

  loginGuest() {
    this.userService.setGuest();
    this.router.navigate(['/']);
  }

  createAccount() {
    this.router.navigate(['/createaccount']);
  }
}
