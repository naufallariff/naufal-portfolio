"use client";
import { useRef, type PointerEvent, type MouseEvent } from "react";

// Native touch scrolling; mouse dragging avoids a React animation/render loop.
export function useDragScroll() {
    const ref = useRef<HTMLDivElement>(null);
    const drag = useRef({ x: 0, left: 0, down: false, moved: false });
    const stop = (event: PointerEvent<HTMLDivElement>) => {
        drag.current.down = false;
        delete event.currentTarget.dataset.dragging;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    };
    return {
        ref,
        onPointerDown(event: PointerEvent<HTMLDivElement>) {
            if (event.pointerType !== "mouse" || event.button !== 0 || (event.target as Element).closest("button, a")) return;
            event.stopPropagation();
            drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, down: true, moved: false };
        },
        onPointerMove(event: PointerEvent<HTMLDivElement>) {
            if (!drag.current.down) return;
            const delta = event.clientX - drag.current.x;
            if (!drag.current.moved && Math.abs(delta) < 6) return;
            drag.current.moved = true;
            event.currentTarget.dataset.dragging = "true";
            event.currentTarget.setPointerCapture(event.pointerId);
            event.currentTarget.scrollLeft = drag.current.left - delta;
            event.preventDefault();
        },
        onPointerUp: stop,
        onPointerCancel: stop,
        onPointerLeave(event: PointerEvent<HTMLDivElement>) {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) stop(event);
        },
        onClickCapture(event: MouseEvent<HTMLDivElement>) {
            if (drag.current.moved) {
                event.preventDefault(); event.stopPropagation(); drag.current.moved = false;
            }
        },
    };
}
