/**
 * useListEditor.js
 *
 * Everything the list screen can do, as one hook. A component calls
 * duplicateItem(index) and never has to know about the contexts, the
 * transaction stack or the model behind it.
 */
import { useCurrentList } from '../context/CurrentListContext.jsx';
import { useLists } from '../context/ListsContext.jsx';
import { useModals } from '../context/ModalContext.jsx';
import { cloneItem, createListItem, itemValues, valuesAreEqual } from '../model/listItem.js';
import { normalizeListName } from '../model/wolfieList.js';
import { DuplicateItem_Transaction } from '../transactions/DuplicateItem_Transaction.js';
import { EditItem_Transaction } from '../transactions/EditItem_Transaction.js';
import { DeleteItem_Transaction } from '../transactions/DeleteItem_Transaction.js'; 
import { AddItem_Transaction} from '../transactions/AddItem_Transaction.js'; 
import { MoveItem_Transaction} from '../transactions/MoveItem_Transaction.js'; 
import { RenameList_Transaction} from '../transactions/RenameList_Transaction.js'; 

/** what the item modal is currently being used for */
export const ItemModalModes = {
    EDIT: 'edit',
    CREATE: "create"
};

export function useListEditor() {
    const { list, operations, addTransaction, undo, redo, canUndo, canRedo} = useCurrentList();
    const { closeList } = useLists();
    const { openItemModal, closeItemModal, inform, askConfirm } = useModals();

    function requestEditItem(index) {
        openItemModal({
            mode: ItemModalModes.EDIT,
            index,
            itemCount: list.items.length,
            values: itemValues(list.items[index])
        });
    }

    // this just opens modal for creating an item 
     function requestAddItem() { 
        openItemModal({
            mode: ItemModalModes.CREATE,
            index:list.items.length,
            itemCount: list.items.length,
            values: createListItem() 
        });
    }

    /**
     * OK or Next or in the item modal. Records the edit, or does nothing if
     * nothing changed.
     *
     * @param {Object} request { mode, index, values, then } where then is
     * 'close' or 'next'
     */
    function commitItemModal({ mode, index, values, then = 'close' }) {
        // the alert opens on top of the item modal, so what was typed is kept
        if (values.description === '') {
            inform({ title: 'A Description Is Required', message: 'Every item needs a description.' });
            return;
        }

         if (mode === ItemModalModes.CREATE) { // check if user is adding a new item 
           
            let newItem = createListItem(values); // creates new item the user wants 
            addTransaction(new AddItem_Transaction(operations, list.items.length, newItem));
            
            closeItemModal(); 
            return; 
        }

        const oldValues = itemValues(list.items[index]);
        if (!valuesAreEqual(oldValues, values)) {
            addTransaction(new EditItem_Transaction(operations, index, oldValues, values));
        }

        // moves to next or prev item 
        if (then === 'next') {
            requestEditItem(index + 1);
        } else if (then === 'previous') {
            requestEditItem(index - 1);
        } else {
            closeItemModal();
        }
    }

    /**
     * Deleting an item in list is undoable — the transaction stack covers edits
     * made inside a list — guarded by the warning modal first 
     * - creates new transaction for undo/redo 
     */ 
    function requestDeleteItem(index) { 
        askConfirm({
            title: 'Delete This Item?',
            message: `The item "${list.items[index].description}" and everything in it will be permanently deleted. You can undo this action.`,
            acceptLabel: 'Delete Item',
            onAccept: () =>  (addTransaction(new DeleteItem_Transaction(operations, index, list.items[index]))) 
        });
    }

    /** the copy is made here, once, so every redo puts back the same copy */
    function duplicateItem(index) {
        addTransaction(new DuplicateItem_Transaction(operations, index, cloneItem(list.items[index])));
    }

    function moveItem(fromIndex, toIndex) {
        if (fromIndex === toIndex) return;
        addTransaction(new MoveItem_Transaction(operations, fromIndex, toIndex)); // add onto transac stack
    }

    function renameList(requestedName) {
        const newName = normalizeListName(requestedName);
        if (newName === list.name) return;
        addTransaction(new RenameList_Transaction(operations, list.name, newName)); 
    }

    return {
        list,
        items: list?.items ?? [],
        canUndo,
        canRedo,
        undo,
        redo,
        closeList,
        requestEditItem,
        requestDeleteItem, // so ListView can call it 
        requestAddItem, 
        commitItemModal,
        duplicateItem,
        moveItem,
        renameList
    };
}


