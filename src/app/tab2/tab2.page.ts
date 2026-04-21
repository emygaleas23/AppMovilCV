import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonMenu, IonMenuToggle, IonButtons, IonMenuButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonLabel, IonList, IonItem, IonChip, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { school, briefcase, bulb, languageOutline, laptop } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [ FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonMenu, IonMenuToggle, IonButtons, IonMenuButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonLabel, IonList, IonItem, IonChip, IonIcon ]
})
export class Tab2Page {
  constructor() {
    addIcons({
      school,
      briefcase,
      bulb,
      "language-outline": languageOutline,
      laptop
    })
  }
  menuType: string = 'overlay';
}