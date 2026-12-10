import {AfterViewInit, Component, inject, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import {webSocket} from 'rxjs/webSocket';

interface User {
  name: string,
  uuid: string,
  email: string,
  password: string,
}

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home implements OnInit {
  centerPage!: HTMLElement;
  messageInput!: HTMLTextAreaElement;
  pageMessages!: HTMLElement;
  errorPanel!: HTMLElement;
  websocket!: WebSocket;
  testUser!: User;

  router = inject(Router);

  async ngOnInit() {
    this.centerPage = <HTMLElement>document.getElementById('center_page');
    this.messageInput = <HTMLTextAreaElement>document.getElementById('message_input') as HTMLTextAreaElement;
    this.pageMessages = <HTMLElement>document.getElementById('center_page_messages');
    this.errorPanel = <HTMLElement>document.getElementById('error_message_panel');

    this.websocket = new WebSocket('ws://3.92.75.109:8080');

    if (localStorage.getItem('login') === undefined) {
      //Prompt account login/creation
      this.router.navigate(['account'])

    }

    this.testUser = {name: 'RedThunder', uuid: 'testuuid', email: 'email', password :'pass'}

    let attempts = 0
    let reconnected = false;
    const testConnection = setInterval(() => {
      if (attempts > 5) {
        console.log('Failed to connect to server.')
        clearInterval(testConnection);
        this.errorPanel!!.style.opacity = '1';
        this.errorPanel!!.innerText = 'Cant connect to server, refresh or retry later!';
      }

      if (this.websocket.readyState === 3 || this.websocket.readyState === undefined) {
        this.websocket = new WebSocket('ws://3.92.75.109:8080');
        attempts++;
        console.log('Websocket disconnected, Attempting reconnect!');

        if (this.websocket.readyState === 1 && !reconnected) {
          reconnected = true;
          this.errorPanel!!.style.opacity = '';
        } else {
          this.errorPanel!!.style.opacity = '1';
          this.errorPanel!!.innerText = 'Disconnected from server, Reconnecting!';
        }
      }
    }, 5000);

    this.websocket.onopen = () => {
      this.websocket.send(JSON.stringify({type: 'request'}));
    }

    this.websocket.onmessage = (event: MessageEvent) => {
      let pMessage = JSON.parse(event.data);
      //This is where msgs from backend are handled. Types are attached to the msg to show its purpose.
      //message is for messages being sent to be added to pages
      //There aren't any other yet
      switch (pMessage.type) {
        case 'message':
          this.addMessage(pMessage);
          break;
        case 'request':
          pMessage.data.forEach((msg: any) => {
            const message = JSON.parse(msg.message);
            this.addMessage({user: msg.name, time: message.time, message: message.message});
          });
          break;
        default:
          console.log('Message Received, idk what to do with it');
      }
    }

    const response = await fetch('http://localhost:3000/api');
  }

  messageBoxHeight(): void {
    this.messageInput.style.height = "auto"
    this.messageInput.style.height = this.messageInput.scrollHeight + "px"
  }

  messageEnter(event: Event | undefined): void {
    event?.preventDefault()
    let keyevent = event as KeyboardEvent;

    if (keyevent.key === 'Enter' || keyevent.keyCode === 13) {
      if (this.messageInput.value.length == 0) { return }
      this.sendMessage('RedThunder117', this.messageInput.value.trim())
    }
    this.messageInput.value = '';
    this.messageBoxHeight()
  }

  async sendMessage(name: string, content: string): Promise<void> {
    //Sends message data to backend
    const d = new Date();
    let time = d.getMonth()+1 + ' / ' + d.getDate() + ' ' + d.toLocaleTimeString();

    //Send msg to server
    try {
      this.websocket.send(JSON.stringify({
        type: 'message',
        name: this.testUser.name,
        uuid: this.testUser.uuid,
        time: time,
        message: content,
      }));
    } catch (e) {
      console.log('Websocket connection failed', e);
      this.errorPanel!!.style.opacity = '1';
      this.errorPanel!!.innerText = 'There was an error sending the message!';
      setTimeout(() => { this.errorPanel!!.style.opacity = '' }, 5000);
    }
  }

  addMessage(pMessage: any): void {
    //Loads message from backend onto page. The users msgs are also only added when received from the backend.
    let prevUser: string | null = null;
    try {
      prevUser = this.pageMessages.children[0].getAttribute('data-user');
    } catch (e) {}

    let message: string
    if (prevUser != null && prevUser == 'RedThunder117') {
      message = "<div class='user_message shortened_msg' data-user=" + pMessage.user + " data-time=" + pMessage.time + "><div class=\"user_message_content\">" + pMessage.message + "</div><div class='shortened_msg_time'>" + pMessage.time + "</div></div>"
    } else {
      message = "<div class='user_message' data-user=" + pMessage.user + "><div class=\"user_message_img\"></div><div class=\"user_message_name\">" + pMessage.user + " <div class=\"user_message_time\">" + pMessage.time + "</div> </div><div class=\"user_message_content\">" + pMessage.message + "</div></div>"
    }

    this.pageMessages.innerHTML = message + this.pageMessages.innerHTML;
  }
}
