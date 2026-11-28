import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Memories } from './memories/memories';
import { Reasons } from './reasons/reasons';
import { Letters } from './letters/letters';
import { Finale } from './finale/finale';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Memories, Reasons, Letters, Finale],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
isOpened = false;
showMemories = false;
showReasons = false;
showLetters = false;
showFinale = false;

openSurprise() {
  this.isOpened = true;
}
continueToMemories() {
  this.showMemories = true;
}
continueToReasons() {
  this.showReasons = true;
}
continueToLetters() {
  this.showLetters = true;
}
continueToFinale() {
  this.showFinale = true;
}
@ViewChild('backgroundMusic')
backgroundMusic!: ElementRef<HTMLAudioElement>;

isMusicPlaying = false;

toggleMusic() {
  const audio = this.backgroundMusic.nativeElement;

  if (this.isMusicPlaying) {
    audio.pause();
    this.isMusicPlaying = false;
  } else {
    audio.play()
      .then(() => {
        this.isMusicPlaying = true;
      })
      .catch(error => {
        console.error('Music could not be played:', error);
      });
  }
}
}
