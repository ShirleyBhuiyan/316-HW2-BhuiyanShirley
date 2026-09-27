/**
 * AddItem_Transaction.js
 *
 * The jsTPS library employs the Command design pattern, and each transaction,
 * including this one, is used as a command: an undoable action packaged as an
 * object with doTransaction() and undoTransaction().
 *
 * Adds a new item to the end of the list 
 */
import { jsTPS_Transaction } from '../lib/jsTPS.js';

export class AddItem_Transaction extends jsTPS_Transaction {
    #operations;
    #index;
    #newItem;

    /**
     * @param {Object} operations the list operations handed out by CurrentListContext
     * @param {number} index which item was duplicated
     * @param {Object} newItem the deleted item to insert, already made
     */
    constructor(operations, index, newItem) {
        super();
        this.#operations = operations;
        this.#index = index;
        this.#newItem = newItem;
    }

    //undoes addition  of item by putting by removing it at the end of the list 
    undoTransaction() {
        this.#operations.removeItemAt(this.#index);
    }

    // does the actual adding of item when transaction is ran 
    doTransaction() {
        this.#operations.addItem(this.#newItem, this.#index);
    }

    toString() {
        return `DeleteItem_Transaction(index ${this.#index})`;
    }
}
