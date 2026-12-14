import type { SweetOrder } from '../data/sweet-order';

export abstract class SweetPresenter {
    abstract get order(): SweetOrder ;
    abstract get price(): number;
    abstract updateOrder(order: SweetOrder): void;
    abstract buildEmailBody(comment: string): string;
}
