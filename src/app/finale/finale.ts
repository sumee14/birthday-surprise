import { Component } from '@angular/core';

@Component({
  selector: 'app-finale',
  standalone: true,
  templateUrl: './finale.html',
  styleUrl: './finale.css'
})
export class Finale {

  letterOpened = false;

  openLetter() {
    this.letterOpened = true;
  }

}