import { Component, ViewChild, viewChild } from '@angular/core';
import { GalleryComponent } from './components/gallery/gallery.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  appTitle = "Component Communication using Template Variables"

  @ViewChild(GalleryComponent) gallerComponent!: GalleryComponent;

  addNewPicture() {
    console.log('added new picture');
    const newImage = this.gallerComponent.generateImage();
    this.gallerComponent.pictures.push(newImage);
  }

  removeFirstPicture() {
    console.log('removed first picture');
    this.gallerComponent.pictures.shift();
  }
}
