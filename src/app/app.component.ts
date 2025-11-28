import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Class } from './Class/class';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Class],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'laba9_10';
}
