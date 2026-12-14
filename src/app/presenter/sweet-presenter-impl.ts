import { inject, Service } from '@angular/core';

import type { SweetOrder } from '../data/sweet-order';
import { SweetRepository } from '../repository/sweet-repository';

import { SweetPresenter } from './sweet-presenter';

@Service()
export class SweetPresenterImpl extends SweetPresenter {

    private sweetRepository = inject(SweetRepository);

    override get order(): SweetOrder {
        return this.sweetRepository.order;
    }

    override get price(): number {

        const order = this.sweetRepository.order;
        let price = 0;

        if (order.product === 'pancake') {
            price = order.kingSize ? 395 : 295;
        }
        else if (order.product === 'waffle') {
            price = 350;
        }
        else if (order.product === 'churros') {
            if (order.churrosCount === 5) {
                price = 300;
            }
            else if (order.churrosCount === 10) {
                price = 550;
            }
            else if (order.churrosCount === 15) {
                price =750;
            }
        }

        if (order.topping === 'sugar') {
            price +=50;
        }
        else if (order.topping === 'chocolate') {
            price += 200;
        }
        else if (order.topping === 'jam' && order.product !== 'churros') {
            price += 150;
        }

        if (order.product !== 'churros') {
            if (order.whippedCream) {
                price += 95;
            }

            if (order.hazelnuts) {
                price += 130;
            }
        }

        return price / 100;
    }

    override updateOrder(order: SweetOrder): void {
        
        if (order.product !== 'pancake'
            && order.product !== 'waffle'
            && order.product !== 'churros') {
            return;
        }
        
        let kingSize = order.kingSize;
        let churrosCount = order.churrosCount;
        let topping = order.topping;
        let whippedCream = order.whippedCream;
        let hazelnuts = order.hazelnuts;

        if (order.product !== 'pancake') {
            kingSize = false;
        }

        if (churrosCount !== 5 && churrosCount !== 10 && churrosCount !== 15) {
            churrosCount = 5;
        }

        if (topping !== 'none' && topping !== 'sugar' && topping !== 'chocolate' && topping !=='jam') {
            topping ='none';
        }

        if (order.product === 'churros') {
            if (topping === 'jam') {
                topping = 'none';
            }

            whippedCream = false;
            hazelnuts = false;
        }

        this.sweetRepository.update({
            product: order.product,
            kingSize: kingSize,
            churrosCount: churrosCount,
            topping: topping,
            whippedCream: whippedCream,
            hazelnuts: hazelnuts
        });
    }
    override buildEmailBody(comment: string): string {
        const order = this.sweetRepository.order;

        let product = '* ' + order.product;

        if (order.product === 'pancake') {
            product += order.kingSize ? ' : king size' : ' : normal';
        }
        else if (order.product === 'churros') {
            product += ' : ' + order.churrosCount;
        }

        let extras = 'none';

        if (order.whippedCream && order.hazelnuts) {
            extras = 'whipped cream, hazelnuts';
        }
        else if (order.whippedCream) {
            extras = 'whipped cream';
        }
        else if (order.hazelnuts) {
            extras = 'hazelnuts';
        }

        return 'My order:\n' +
            product + '\n' +
            '* topping : ' + order.topping + '\n' +
            '* extras : ' + extras + '\n\n' +
            'My comment:\n' + comment;
    }
}
