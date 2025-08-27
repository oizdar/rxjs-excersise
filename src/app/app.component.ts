import { Component, DestroyRef, effect, OnInit, signal } from '@angular/core';
import { interval, map } from "rxjs";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickCount = signal(0);

  constructor(private destroyRef: DestroyRef) {
    effect(() => {
      console.log(`Clicked button ${this.clickCount()} times.`);
    });
  }
  ngOnInit(): void {
    const subscription = interval(1000)
      .pipe(
        map(x => x * 2)
      //   can pass multiple operators here
      )
      .subscribe(x => console.log(x)); // can be also object with next, error, complete callbacks

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    })
  }

  onClick() {
    this.clickCount.update(prevCount => prevCount + 1);
  }
}
