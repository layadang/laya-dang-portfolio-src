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

const DraggableComponent: React.FC<DraggableProps> = ({
    name,
    children,
    defaultPosition,
}) => {
    const nodeRef = useRef(null);
    return (
        <Draggable defaultPosition={defaultPosition} nodeRef={nodeRef}>
            <div className={`${name} draggable`} ref={nodeRef}>
                {children}
            </div>
        </Draggable>
    );
};

export default DraggableComponent;
