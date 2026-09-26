/**
 * DeleteItem_Transaction.js
 *
 * The jsTPS library employs the Command design pattern, and each transaction,
 * including this one, is used as a command: an undoable action packaged as an
 * object with doTransaction() and undoTransaction().
 *
 * Deletes chosen item by removing it from list 
 */
import { jsTPS_Transaction } from '../lib/jsTPS.js';

export class DeleteItem_Transaction extends jsTPS_Transaction {
    #operations;
    #index;
    #copy;

    /**
     * @param {Object} operations the list operations handed out by CurrentListContext
     * @param {number} index which item was duplicated
     * @param {Object} copy the deleted item to insert, already made
     */
    constructor(operations, index, copy) {
        super();
        this.#operations = operations;
        this.#index = index;
        this.#copy = copy;
    }

    //undoes deletion by putting the deleted item into original position in list 
    undoTransaction() {
        this.#operations.addItem(this.#copy, this.#index);
    }

    // does the actual deletion when transaction is ran 
    doTransaction() {
        this.#operations.removeItemAt(this.#index);
    }

    toString() {
        return `DeleteItem_Transaction(index ${this.#index})`;
    }
}
