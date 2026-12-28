/**
 * @file Draggable.tsx.
 * @description Wrapper for react-draggable component.
 */

import React, { useRef } from "react";
import Draggable from "react-draggable";

import "./Draggable.css";

interface DraggableProps {
    name?: string;
    children: React.ReactNode;
    defaultPosition: { x: number; y: number };
}

function DraggableComponent({
    name,
    children,
    defaultPosition,
    bringToFront = false,
}: DraggableProps & { bringToFront?: boolean }): React.JSX.Element {
    const nodeRef = useRef<HTMLDivElement>(null);

    const handleStart = () => {
        if (bringToFront && nodeRef.current) {
            nodeRef.current.style.zIndex = "10000";
        }
    };

    const handleStop = () => {
        if (bringToFront && nodeRef.current) {
            nodeRef.current.style.zIndex = "";
        }
    };

    return (
        <Draggable
            defaultPosition={defaultPosition}
            nodeRef={nodeRef}
            onStart={handleStart}
            onStop={handleStop}
        >
            <div className={`${name} draggable`} ref={nodeRef}>
                {children}
            </div>
        </Draggable>
    );
}

export default DraggableComponent;
