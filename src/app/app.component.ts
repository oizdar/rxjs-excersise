import { Component, DestroyRef, effect, OnInit, signal } from '@angular/core';
import { interval, map, Observable } from "rxjs";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickCount = signal(0);
  clickCount$ = toObservable(this.clickCount);
  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });

  customInterval$ = new Observable((subscriber) => {
    let timesExecuted = 0;
    const interval = setInterval(() => {
      // subscriber.error()
      if (timesExecuted >= 3) {
        clearInterval(interval);
        subscriber.complete();
        return;
      }
      console.log('Emitting new value..');
      subscriber.next({ message: 'New value'});
      timesExecuted++;
    }, 2000)
  });

  constructor(private destroyRef: DestroyRef) {
    // effect(() => {
    //   console.log(`Clicked button ${this.clickCount()} times.`);
    // });
    // toObservable(this.clickCount)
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

    this.clickCount$.subscribe(x => console.log(`Clicked button ${this.clickCount()} times.`));

    this.customInterval$.subscribe({
      next: x => console.log(x),
      complete: () => console.log('Completed')
      // error: () => console.log('Error')
    });
  }

  onClick() {
    this.clickCount.update(prevCount => prevCount + 1);
  }
}
