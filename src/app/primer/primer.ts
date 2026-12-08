import { Component, OnInit } from '@angular/core';
import { Text } from '../serveis/text';

@Component({
  selector: 'app-primer',
  imports: [],
  templateUrl: './primer.html',
  styleUrl: './primer.css',
})
export class Primer implements OnInit {
  constructor(private servei: Text) {}

  ngOnInit(): void {
    this.servei.text = document.getElementById('div1')!.innerHTML;
  }
}
