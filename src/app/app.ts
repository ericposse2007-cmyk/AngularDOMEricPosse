import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dom } from './dom/dom';
import { Primer } from './primer/primer';
import { Segon } from './segon/segon';

@Component({
  imports: [RouterOutlet, Dom, Primer, Segon],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularDOMEricPosse');
}
