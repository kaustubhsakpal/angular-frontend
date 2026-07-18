import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Day1');
  name="kaush";
 test= function test() {
   let adding=20+10; 
   let sub =20-10;
   let sum=adding-sub
  
   
    return 1;
    
  }
}
