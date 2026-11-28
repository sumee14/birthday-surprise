import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-memories',
  imports: [],
  templateUrl: './memories.html',
  styleUrl: './memories.css',
})
export class Memories {
  @Output() next = new EventEmitter<void>();
  nextSection() {
    this.next.emit();
  }
}
