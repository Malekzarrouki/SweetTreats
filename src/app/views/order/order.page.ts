import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonGrid,
  IonRow,
  IonLabel,
  IonRadio,
  IonRadioGroup,
} from '@ionic/angular';

import { SweetPresenter } from '../../presenter/sweet-presenter';

@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
  imports: [
    FormsModule,
    IonContent,
    IonGrid,
    IonRow,
    IonLabel,
    IonRadio,
    IonRadioGroup,
  ],
})
export class OrderPage {

  private sweetPresenter = inject(SweetPresenter);

  get selectedProduct(): string {
    return this.sweetPresenter.order.product;
  }

  set selectedProduct(product: string) {
    const order = this.sweetPresenter.order;

    this.sweetPresenter.updateOrder({
      product: product,
      kingSize: order.kingSize,
      churrosCount: order.churrosCount,
      topping: order.topping,
      whippedCream: order.whippedCream,
      hazelnuts: order.hazelnuts,
    });
  }
}