import { Component, OnInit } from '@angular/core';
@Component({
  imports: [],
  selector: 'app-dom',
  styleUrl: './dom.css',
  templateUrl: './dom.html',
})
export class Dom implements OnInit {

  ngOnInit(): void {
    this.ex1();
  }

  ex1 = () => {
    var doc = document.getElementById('exercici1')!;
  };
}
