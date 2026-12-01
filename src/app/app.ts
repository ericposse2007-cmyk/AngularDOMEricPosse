import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Dom} from './dom/dom';

@Component({
  imports: [RouterOutlet, Dom],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularDOMEricPosse');
}
