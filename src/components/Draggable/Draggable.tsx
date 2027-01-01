/**
 * @file Draggable.tsx.
 * @description Wrapper for react-draggable component.
 */

import React from "react";
// import Draggable from "react-draggable";
import { useDraggable } from "@dnd-kit/react";

import "./Draggable.css";

interface DraggableProps {
    name?: string;
    children: React.ReactNode;
    defaultPosition: { x: number; y: number };
    bringToFront?: boolean;
    id: string;
}

function DraggableComponent({
    name,
    children,
    defaultPosition,
    bringToFront = false,
    id,
}: DraggableProps): React.JSX.Element {
    const { ref, isDragging } = useDraggable({
        id,
    });

    const style: React.CSSProperties = {
        position: "absolute",
        left: defaultPosition.x,
        top: defaultPosition.y,
        // zIndex: bringToFront && isDragging ? 9999 : undefined,
    };

    return (
        <div
            ref={ref}
            className={`${name ?? ""} draggable`}
            style={style}
            data-dragging={isDragging}
        >
            {children}
        </div>
    );
}

export default DraggableComponent;
