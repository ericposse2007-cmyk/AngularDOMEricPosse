import { Component, Input } from '@angular/core';
import { Text } from '../serveis/text';

@Component({
  selector: 'app-segon',
  imports: [],
  templateUrl: './segon.html',
  styleUrl: './segon.css',
})
export class Segon {
  @Input() textInput: string = '';

  constructor(public servei: Text) {}
}
