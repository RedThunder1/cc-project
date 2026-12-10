import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {UserService} from './utils/user.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  providers: [UserService]
})
export class App {
  protected readonly title = signal('cc-project');
}
