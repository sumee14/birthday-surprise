import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-letters',
  standalone: true,
  templateUrl: './letters.html',
  styleUrl: './letters.css'
})
export class Letters {

  @Output() next = new EventEmitter<void>();
  letterImages = [
  '/images/letter1.jpg',
  '/images/letter2.jpg',
  '/images/letter3.jpg',
  '/images/letter4.jpg',
  '/images/letter5.jpg',
  '/images/letter6.jpg'
];

  openedLetterId: number | null = null;

  letters = [
    {
      id: 1,
      title: "When you miss me",
      message: "Even when we're apart, you're never far from my heart. I wish I could be beside you right now, holding your hand and reminding you that I'm always here for you. ❤️"
    },
    {
      id: 2,
      title: "When you're feeling sad",
      message: "You don't have to pretend to be okay with me. You can have bad days, cry, be quiet, or simply be yourself. I'll always want to be someone you can lean on."
    },
    {
      id: 3,
      title: "When you can't sleep",
      message: "Close your eyes, take a deep breath, and imagine me telling you how much you mean to me. I hope your mind finds peace and your heart feels safe tonight. 🌙"
    },
    {
      id: 4,
      title: "When you're angry at me",
      message: "I know I won't always be perfect. But your feelings matter to me. I want to listen, understand you, and work things out with you instead of letting us drift apart."
    },
    {
      id: 5,
      title: "When you need to feel loved",
      message: "You are loved not just for what you do, but for who you are. Your little habits, your imperfections, your dreams, your laughter—every part of you matters to me."
    },
    {
      id: 6,
      title: "When you need a smile",
      message: "Remember that somewhere there's a person who randomly smiles at their phone because of you, who thinks about you in the middle of the day, and who considers you one of life's greatest gifts. 😊"
    }
  ];

  toggleLetter(id: number) {
    if (this.openedLetterId === id) {
      this.openedLetterId = null;
    } else {
      this.openedLetterId = id;
    }
  }

  finishLetters() {
    this.next.emit();
  }

}