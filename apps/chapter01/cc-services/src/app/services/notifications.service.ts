import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class NotificationsService {
    count$ = new BehaviorSubject(0);

    setCount(count: number) {
        this.count$.next(count)
    }
}