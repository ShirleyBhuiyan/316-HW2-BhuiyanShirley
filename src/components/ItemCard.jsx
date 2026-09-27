/**
 * ItemCard.jsx
 *
 * Creates component that draws one item from a list
 */ 

import IconButton, { DELETE_GLYPH, DUPLICATE_GLYPH } from './IconButton.jsx';
import {DateUtil} from "../common/DateUtil.js"; 
export default function ItemCard({ item, index, onOpen, onDelete, onDuplicate, onDragStart, onDragEnd }) {
   /** a item is reachable by keyboard, so it has to be operable by keyboard */
    function handleKeyDown(event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        onOpen();
    }

    let priorityColoring = "border-l-priority-low"; 
    if(item.priority === "High") { 
        priorityColoring = "border-l-priority-high"; 
    } else if (item.priority === "Medium") { 
        priorityColoring = "border-l-priority-medium"
    } else { 
        priorityColoring = "border-l-priority-low"
    }

    let priorityPill = "bg-priority-low text white font-bold";
     if(item.priority === "High") { 
        priorityPill = "bg-priority-high"; 
    } else if (item.priority === "medium") { 
        priorityPill = "bg-priority-Medium"
    } else { 
        priorityPill = "bg-priority-low"
    }


     return (
            <li
                className={`item-card item-grid group mt-2.5  cursor-pointer items-center gap-3
                           rounded-card border-l-[0.3125rem] ${priorityColoring} bg-sbu-white
                           px-[0.875rem] py-3.5 shadow-card transition-[box-shadow,transform]
                           durationf-150 first:mt-0 hover:-translate-y-px hover:shadow-card-hover
                           focus-visible:outline-[0.1875rem] focus-visible:outline-offset-2
                           focus-visible:outline-sbu-red
                           
                           ${item.priority==='Low'?  'border-l-priority-low' : item.priority === "Medium" ? 'border-l-priority-medium' : item.priority === "High" ? 'border-l-priority-high' : 'border-l-priority-low'}
                        `}

                data-index={index} // holds item's position in list, which the drag and drop code in ListView must read 
                draggable={true} 
                role="button"
                tabIndex={0}
                aria-label={`Edit the item ${item.description}${item.completed ? ', completed' : ''}`} // Item card has to carry the following: an accessible name (an aria-label) of Edit the item followed by its description, and completed if completed is true 
                onClick={onOpen}
                onDragStart = {onDragStart}
                onDragEnd = {onDragEnd}
                onKeyDown={handleKeyDown}>
    
                    <span className="drag-handle" aria-hidden="true"> 
                        ⠿
                    </span>
                    <span className="area-description item-description truncate text-[1.125rem] font-bold">
                        {item.description}
                    </span>
                    <span className={`area-priority item-priority ${priorityPill} text-center`}>
                        {item.priority}
                    </span>
                    <span className="area-completed item-completed text-center">
                        {item.completed ? '✔' : ""}
                    </span>
                    <span className="area-target item-targetDate text-center">
                        {DateUtil.format(item.targetDate)}
                    </span>
                     <span className="area-entered item-date-entered text-center">
                        {DateUtil.format(item.dateEntered)}
                    </span>
                <div className="flex min-w-0 flex-1 flex-row">
                <div className="flex gap-1">
                    <IconButton
                        action="duplicate-item"
                        label={`Duplicate the item ${item.description}`}
                        glyph={DUPLICATE_GLYPH}
                        danger
                        onClick={onDuplicate} />
                    <IconButton
                        action="delete-item"
                        label={`Delete the item ${item.description}`}
                        glyph={DELETE_GLYPH}
                        danger
                        onClick={onDelete} />
                </div>
                </div> 
            </li>
        );
    }