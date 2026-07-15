import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AttributeDirective } from './attribute.directive';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  styleUrls: ['./app.component.scss'],
  imports: [CommonModule, AttributeDirective, FormsModule],
})
export class AppComponent {
  appTitle = "Attribute Directive in Angular";
  searchText = '';
  color = 'yellow';
}
