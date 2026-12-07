import { Service } from '@angular/core';

import type { SweetOrder } from '../data/sweet-order';

import { SweetRepository } from './sweet-repository';

@Service()
export class SweetRepositoryDummyImpl extends SweetRepository {
    override  order: SweetOrder = {
        product: 'pancake' ,
        kingSize: false,
        churrosCount: 5,
        topping: 'none',
        whippedCream: false,
        hazelnuts: false
    };

    override update(order: SweetOrder): void {
        this.order = order ;
    }
}
