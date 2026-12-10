import {Component, inject, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage implements OnInit {
  http = inject(HttpClient);

  identifier!: HTMLInputElement;
  password!: HTMLInputElement;

  ngOnInit() {
    this.identifier = <HTMLInputElement>document.getElementById('account_identifier')
    this.password = <HTMLInputElement>document.getElementById('account_password')
  }

  submit() {
    this.http.post('http://3.92.75.109:3000/login', {identifier: this.identifier, password: this.password}).subscribe(data => console.log(data));
  }
}
