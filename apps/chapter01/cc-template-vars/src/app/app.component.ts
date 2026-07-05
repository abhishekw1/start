import { Component, viewChild } from '@angular/core';
import { GalleryComponent } from './components/gallery/gallery.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  appTitle = "Component Communication using Template Variables"

  gallerComponent = viewChild(GalleryComponent);

  addNewPicture() {
    const newImage = this.gallerComponent()?.generateImage();
    if (newImage) {
      this.gallerComponent()?.pictures.push(newImage);
    }
  }

  removeFirstPicture() {
    this.gallerComponent()?.pictures.shift();
  }
}
