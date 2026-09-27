/**
 * MoveItem_Transaction.js
 *
 * The jsTPS library employs the Command design pattern, and each transaction,
 * including this one, is used as a command: an undoable action packaged as an
 * object with doTransaction() and undoTransaction().
 *
 * Movies one item and drops the item where the user wants it 
 *
 */
import { jsTPS_Transaction } from '../lib/jsTPS.js';

export class MoveItem_Transaction extends jsTPS_Transaction {
    #operations;
    #fromIndex;
    #toIndex;

    /**
     * @param {Object} operations the list operations handed out by CurrentListContext
     * @param {number} index which item was duplicated
     * @param {Object} copy the copy to insert, already made
     */
    constructor(operations, fromIndex, toIndex) {
        super();
        this.#operations = operations;
        this.#fromIndex = fromIndex; // where item originally was located 
        this.#toIndex = toIndex; // where the user wants to place the item// new item positon 
    }

    doTransaction() {
        this.#operations.moveItem(this.#fromIndex, this.#toIndex);
    }

    undoTransaction() {
        this.#operations.moveItem(this.#toIndex, this.#fromIndex); // bring it back to its original spot 
    }

    toString() {
        return `MoveItem_Transaction(from ${this.#fromIndex} to ${this.#toIndex})`;
    }
}
