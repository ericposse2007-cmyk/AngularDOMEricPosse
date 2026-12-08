import { Component, OnInit } from '@angular/core';
import { yellowSubmarine, changeSize, countWords } from './yellowSubmarine';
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
    this.ex5();
    this.ex7();
    yellowSubmarine('titulo1');
    changeSize('tabla1', '400px', '200px');
    countWords();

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
  ex5 = () => {
    const elements = document.getElementsByClassName('exercici5');
    if (elements.length > 0) {
      elements[0].classList.add('llista-destacada');
    }
  };
  ex7 = () => {
    var docImg = document.getElementById('exercici7')!;
    docImg.innerHTML = '<img src="imatge.png" width="150px">';
  };
}
