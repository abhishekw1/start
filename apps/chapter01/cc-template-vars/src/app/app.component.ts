import { Component } from '@angular/core';
import { GalleryComponent } from './components/gallery/gallery.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  appTitle = "Component Communication using Template Variables"


  addNewPicture(gallery: GalleryComponent) {
    const newImage = gallery.generateImage();
    gallery.pictures.push(newImage);
  }

  removeFirstPicture(gallery: GalleryComponent) {
    gallery.pictures.shift();
  }
}
