import {Component, inject, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-create-account',
  styleUrl: './create-account.css',
  templateUrl: './create-account.html',
})
export class CreateAccount implements OnInit {
  http = inject(HttpClient);

  identifier!: HTMLInputElement;
  email!: HTMLInputElement;
  password!: HTMLInputElement;

  ngOnInit() {
    this.identifier = <HTMLInputElement>document.getElementById('account_identifier');
    this.email = <HTMLInputElement>document.getElementById('account_email');
    this.password = <HTMLInputElement>document.getElementById('account_password');
  }

  submit() {
    this.http.post('http://3.92.75.109:3000/createaccount', {name: this.identifier.value, email: this.email.value, password: this.password.value}).subscribe(data => console.log(data));
  }

}
