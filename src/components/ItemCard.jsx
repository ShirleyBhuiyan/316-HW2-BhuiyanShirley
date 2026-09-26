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

     return (
            <li
                className="item-card group mt-2.5 flex cursor-pointer items-center gap-3
                           rounded-card border-l-[0.3125rem] border-l-sbu-red bg-sbu-white
                           px-[0.875rem] py-3.5 shadow-card transition-[box-shadow,transform]
                           duration-150 first:mt-0 hover:-translate-y-px hover:shadow-card-hover
                           focus-visible:outline-[0.1875rem] focus-visible:outline-offset-2
                           focus-visible:outline-sbu-red"
                data-index={index}
                role="button"
                tabIndex={0}
                aria-label={`Edit the item named ${item.description}`} // Item card has to carry the following: an accessible name (an aria-label) of Edit the item followed by its description
                onClick={onOpen}
                onKeyDown={handleKeyDown}>
    
                <div className="flex min-w-0 flex-1 flex-col">
                    <span className="list-card-title truncate text-[1.125rem] font-bold">
                        {list.name}
                    </span>
                    <span className="list-card-subtitle text-[0.8125rem] text-grey-500">
                        {subtitle}
                    </span>
                </div>
    
                <div className="flex gap-1">
                    <IconButton
                        action="delete-list"
                        label={`Delete the list named ${list.name}`}
                        glyph={DELETE_GLYPH}
                        danger
                        onClick={onDelete} />
                </div>
            </li>
        );
}

