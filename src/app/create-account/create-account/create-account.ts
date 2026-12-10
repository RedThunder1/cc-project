import {Component, inject, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UserService} from '../../utils/user.service';
import {Router} from '@angular/router';

@Component({
  imports: [],
  selector: 'app-create-account',
  styleUrl: './create-account.css',
  templateUrl: './create-account.html',
})
export class CreateAccount implements OnInit {
  http = inject(HttpClient);
  userService = inject(UserService);
  router = inject(Router);

  identifier!: HTMLInputElement;
  email!: HTMLInputElement;
  password!: HTMLInputElement;
  errorPanel!: HTMLElement;

  ip = import.meta.env["NG_APP_IP"];

  ngOnInit() {
    this.identifier = <HTMLInputElement>document.getElementById('account_identifier');
    this.email = <HTMLInputElement>document.getElementById('account_email');
    this.password = <HTMLInputElement>document.getElementById('account_password');
    this.errorPanel = <HTMLElement>document.getElementById('error_message_panel');
  }

  submit() {
    if (this.identifier.value === '' || this.email.value === '' || this.password.value === '') {
      console.log('All fields must be filled out!');
      this.errorPanel!!.style.opacity = '1';
      this.errorPanel!!.innerText = 'All fields must be filled out!';
      setTimeout(() => { this.errorPanel!!.style.opacity = '' }, 5000);
      return;
    }


    this.http.post(`http://${this.ip}:3000/createaccount`, {name: this.identifier.value, email: this.email.value, password: this.password.value}).subscribe({
      next: (data: any) => {
        this.userService.setUser(data.name, data.uuid, data.email, data.password);
        this.router.navigate(['/']);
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
