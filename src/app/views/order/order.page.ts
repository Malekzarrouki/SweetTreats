import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonGrid,
  IonRow,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonCheckbox,
  IonButton,
  IonRouterLink,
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
    IonCheckbox,
    IonButton,
    RouterLink,
    IonRouterLink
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
  get kingSize(): boolean {
  return this.sweetPresenter.order.kingSize;
  }

  set kingSize(value: boolean) {
    const order = this.sweetPresenter.order;

    this.sweetPresenter.updateOrder({
      product: order.product,
      kingSize: value,
      churrosCount: order.churrosCount,
      topping: order.topping,
      whippedCream: order.whippedCream,
      hazelnuts: order.hazelnuts,
    });
  }

  get churrosCount(): number {
  return this.sweetPresenter.order.churrosCount;
  }

  changeChurrosCount(shift: number): void {
    const order = this.sweetPresenter.order;

    this.sweetPresenter.updateOrder({
      product: order.product,
      kingSize: order.kingSize,
      churrosCount: order.churrosCount + shift,
      topping: order.topping,
      whippedCream: order.whippedCream,
      hazelnuts: order.hazelnuts,
    });
  }
  get selectedTopping(): string {
  return this.sweetPresenter.order.topping;
  }

  set selectedTopping(topping: string) {
    const order = this.sweetPresenter.order;

    this.sweetPresenter.updateOrder({
      product: order.product,
      kingSize: order.kingSize,
      churrosCount: order.churrosCount,
      topping: topping,
      whippedCream: order.whippedCream,
      hazelnuts: order.hazelnuts,
    });
  }
  get whippedCream(): boolean {
  return this.sweetPresenter.order.whippedCream;
  }

  set whippedCream(value: boolean) {
    const order = this.sweetPresenter.order;

    this.sweetPresenter.updateOrder({
      product: order.product,
      kingSize: order.kingSize,
      churrosCount: order.churrosCount,
      topping: order.topping,
      whippedCream: value,
      hazelnuts: order.hazelnuts,
    });
  }

  get hazelnuts(): boolean {
    return this.sweetPresenter.order.hazelnuts;
  }

  set hazelnuts(value: boolean) {
    const order = this.sweetPresenter.order;

    this.sweetPresenter.updateOrder({
      product: order.product,
      kingSize: order.kingSize,
      churrosCount: order.churrosCount,
      topping: order.topping,
      whippedCream: order.whippedCream,
      hazelnuts: value,
    });
  }

  get totalPrice(): number {
  return this.sweetPresenter.price;
  }
}