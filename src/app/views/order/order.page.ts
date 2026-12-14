import { Component } from '@angular/core';
import {
  IonContent,
  IonGrid,
  IonRow,
  IonLabel,
} from '@ionic/angular';

@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
  imports: [IonContent, IonGrid, IonRow, IonLabel],
})
export class OrderPage {}