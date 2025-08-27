import { Component, DestroyRef, OnInit } from '@angular/core';
import { interval } from "rxjs";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  constructor(private destroyRef: DestroyRef) {
  }
  ngOnInit(): void {
    const subscription = interval(1000).subscribe(x => console.log(x)); // can be also object with next, error, complete callbacks

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    })
  }
}
