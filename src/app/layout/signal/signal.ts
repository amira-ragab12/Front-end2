import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal {
  myNum = signal(0);
  constructor(){
    effect(()=>{
      console.log("num is :",this.myNum());

    })
  }

  do(){
    // this.myNum.set(10)
    this.myNum.update(v=>v + 20)
  }
}
