import { Component, viewChild } from '@angular/core';
import { GalleryComponent } from './components/gallery/gallery.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  appTitle = "Components Communication using ViewChild()"

  gallery = viewChild(GalleryComponent);

  addNewPicture() {
    const newImage = this.gallery()?.generateImage();
    if (newImage) {
      this.gallery()?.pictures.unshift(newImage);
    }
  }

  removeFirstPicture() {
    this.gallery()?.pictures.shift();
  }
}
