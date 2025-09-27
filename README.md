# Drag superheroes around the field

All elements with class "draggable" are draggable.

Requirements:

+) Used event delegation to track drag start: a single event handler on document for mousedown.

+) If elements are dragged to top/bottom window edges – the page scrolls up/down to allow further dragging.

+) There is no horizontal scroll (this makes the task a bit simpler, adding it is easy).

+) Draggable elements or their parts should never leave the window, even after swift mouse moves.
