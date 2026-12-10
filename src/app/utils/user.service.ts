import {Injectable, Service} from '@angular/core';

export interface User {
  name: string,
  uuid: string,
  email: string,
  password: string,
}

@Injectable()
export class UserService {

  private user: User | undefined;

  setUser(name: string, uuid: string, email: string, password: string) {
    this.user = { name: name, uuid: uuid, email: email, password: password}
  }

  setGuest() {
    this.user = {name: 'Guest', uuid: 'guest', email: 'guest', password: 'guest'};
  }

  getUser() {
    return this.user;
  }

  logout() {
    this.user = undefined;
  }

}
