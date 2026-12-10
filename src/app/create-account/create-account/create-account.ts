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
  errorPanel!: HTMLElement;

  ngOnInit() {
    this.identifier = <HTMLInputElement>document.getElementById('account_identifier');
    this.email = <HTMLInputElement>document.getElementById('account_email');
    this.password = <HTMLInputElement>document.getElementById('account_password');
    this.errorPanel = <HTMLElement>document.getElementById('error_message_panel');
  }

  submit() {
    this.http.post('http://3.92.75.109:3000/createaccount', {name: this.identifier.value, email: this.email.value, password: this.password.value}).subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (err) => {
        if (err.error.includes('Duplicate entry')) {
          console.log('username already exists');
          this.errorPanel!!.style.opacity = '1';
          this.errorPanel!!.innerText = 'That username already exists!';
          setTimeout(() => { this.errorPanel!!.style.opacity = '' }, 5000);
        }
      }
    });
  }

}
