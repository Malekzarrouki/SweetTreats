import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonGrid,
  IonLabel,
  IonRouterLink,
  IonRow,
  IonInput
} from '@ionic/angular';

import type { SweetOrder } from '../../data/sweet-order';
import { SweetPresenter } from '../../presenter/sweet-presenter';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.page.html',
  styleUrls: ['./summary.page.scss'],
  imports: [
    RouterLink,
    IonRouterLink,
    IonButton,
    IonContent,
    IonGrid,
    IonLabel,
    IonRow,
    FormsModule,
    IonInput,
  ],
})
export class SummaryPage {

  private sweetPresenter = inject(SweetPresenter);

  get order(): SweetOrder {
    return this.sweetPresenter.order;
  }

  get totalPrice(): number {
    return this.sweetPresenter.price;
  }
  
  comment: string = '';

  get mailtoLink(): string {
    const body = this.sweetPresenter.buildEmailBody(this.comment);

    return 'mailto:comment@sweet-treats.com?subject=Comment&body='
        + encodeURIComponent(body);
  }
}