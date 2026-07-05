import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  appTitle = "Component Communication using @Input() & @Output()"
  notificationsCount = 0;

  updateNotification(count: number) {
    this.notificationsCount = count;
  }
}
