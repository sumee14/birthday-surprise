import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-reasons',
  standalone: true,
  templateUrl: './reasons.html',
  styleUrl: './reasons.css'
})
export class Reasons {
  @Output() next = new EventEmitter<void>();
  reasonImages = [
  '/images/reason1.jpg',
  '/images/reason2.jpg',
  '/images/reason3.jpg',
  '/images/reason4.jpg',
  '/images/reason5.jpg',
  '/images/reason6.jpg'
];

  reasons = [
    {
      id: 1,
      title: "Your Smile",
      message: "Because your smile makes even my worst days better."
    },
    {
      id: 2,
      title: "Your Kindness",
      message: "I love the way you care about people around you."
    },
    {
      id: 3,
      title: "Your Voice",
      message: "I could listen to you talk for hours."
    },
    {
      id: 4,
      title: "Your Presence",
      message: "Everything feels better when you're around."
    },
    {
      id: 5,
      title: "Your Little Habits",
      message: "Even the smallest things you do make me smile."
    },
    {
      id: 6,
      title: "Simply You",
      message: "I don't need a reason. I just love you for being you."
    }
  ];

  revealedReasons: boolean[] = [
    false, false, false, false, false, false
  ];

  get revealedCount(): number {
    return this.revealedReasons.filter(Boolean).length;
  }

  revealReason(index: number) {
    this.revealedReasons[index] = true;
  }

  continueNext() {
  this.next.emit();
  }

}