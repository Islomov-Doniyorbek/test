import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Answer, Test } from './models/test';

@Component({
  selector: 'app-testlist',
  imports: [MatIconModule],
  templateUrl: './testlist.html',
  styleUrl: './testlist.css',
})
export class Testlist {
  tests: Test[] = [
    {
      id: 1,
      question: "1x3=?",
      answers: [
        {
          id: 1,
          answer: "4",
          isCorrect: false
        },
        {
          id: 1,
          answer: "2",
          isCorrect: false
        },
        {
          id: 1,
          answer: "3",
          isCorrect: true
        },
        {
          id: 1,
          answer: "5",
          isCorrect: false
        },
      ]
    },
    {
      id: 1,
      question: "8x4=?",
      answers: [
        {
          id: 1,
          answer: "23",
          isCorrect: false
        },
        {
          id: 1,
          answer: "22",
          isCorrect: false
        },
        {
          id: 1,
          answer: "32",
          isCorrect: true
        },
        {
          id: 1,
          answer: "52",
          isCorrect: false
        },
      ]
    },
  ]
  isClick = signal(false)
  isCorrect = signal()
  cnt = signal(0)
  checkCorrectAnswer(answer:Answer){
    this.isClick.set(true)
    if(answer.isCorrect) this.isCorrect.set(true)
    }
  next(){
    this.cnt.update(v=>v+1)
    this.isClick.set(false)
  }
}
