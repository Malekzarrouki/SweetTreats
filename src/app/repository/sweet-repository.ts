import type { SweetOrder } from '../data/sweet-order';

export abstract class SweetRepository {
    abstract order : SweetOrder ;
    abstract update(order: SweetOrder): void;
}
