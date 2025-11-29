import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Header } from './header/header';
import { ClassComponent } from './class-component/class';
import { ArrayOneComponent } from './array-one/array-one';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, ClassComponent, RouterLink, RouterLinkActive, ArrayOneComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'laba9_10';
}
