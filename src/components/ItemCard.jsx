/**
 * ItemCard.jsx
 *
 * Creates component that draws one item from a list
 */ 

import IconButton, { DELETE_GLYPH } from './IconButton.jsx';

xport default function ItemCard({ item, index, onOpen, onDelete, }) {
   /** a item is reachable by keyboard, so it has to be operable by keyboard */
    function handleKeyDown(event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        onOpen();
    }

}

