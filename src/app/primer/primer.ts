import { Component, OnInit } from '@angular/core';
import { Text } from '../serveis/text';
import { Segon } from '../segon/segon';

@Component({
  selector: 'app-primer',
  imports: [Segon],
  templateUrl: './primer.html',
  styleUrl: './primer.css',
})
export class Primer implements OnInit {
  textPerPassar: string = '';

  constructor(private servei: Text) {}

  ngOnInit(): void {
    var doc = document.getElementById('div1')!;
    this.servei.text = doc.innerHTML;
    this.textPerPassar = doc.innerHTML;
  }
}
