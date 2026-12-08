import { Component } from '@angular/core';
import { Text } from '../serveis/text';

@Component({
  selector: 'app-segon',
  imports: [],
  templateUrl: './segon.html',
  styleUrl: './segon.css',
})
export class Segon {
  constructor(public servei: Text) {}
}


