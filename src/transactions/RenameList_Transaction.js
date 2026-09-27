/**
 * RenameList_Transaction.js
 *
 * The jsTPS library employs the Command design pattern, and each transaction,
 * including this one, is used as a command: an undoable action packaged as an
 * object with doTransaction() and undoTransaction().
 *
 * Renames list to a different name that the user wants 
 * 
 */
import { jsTPS_Transaction } from '../lib/jsTPS.js';

export class RenameList_Transaction extends jsTPS_Transaction {
    #operations;
    #originalName;
    #newName;

    /**
     * @param {Object} operations the list operations handed out by CurrentListContext
     * @param {number} originalName old list name 
     * @param {Object} newName what the list is going to be renamed to 
     */
    constructor(operations, originalName, newName) {
        super();
        this.#operations = operations;
        this.#originalName = originalName;
        this.#newName = newName;
    }

    doTransaction() {
        this.#operations.setName(this.#newName);
    }

    undoTransaction() {
        this.#operations.removeItemAt(this.#originalName);
    }

    toString() {
        return `RenameList_Transaction(${this.#originalName} is renamed to ${this.#newName})`;
    }
}
