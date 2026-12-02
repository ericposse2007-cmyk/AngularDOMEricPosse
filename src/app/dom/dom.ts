import { Component, OnInit } from '@angular/core';
import { yellowSubmarine,changeSize} from './yellowSubmarine';
@Component({
  imports: [],
  selector: 'app-dom',
  styleUrl: './dom.css',
  templateUrl: './dom.html',
})
export class Dom implements OnInit {

  ngOnInit(): void {
    this.ex1();
    this.ex2();
    yellowSubmarine('titulo1');
    changeSize('tabla1', '400px', '200px');

  }

  ex1 = () => {
    var doc = document.getElementById('exercici1')!;
    doc.innerHTML = doc.innerHTML.toUpperCase();
  };

  ex2 = () => {
    const docUrl = document.getElementById('exercici2');
    if (docUrl) {
      docUrl.innerHTML = document.URL;
    }
  };
}
