/**
 * @file Window.tsx.
 * @description Generic window component
 */

import React from "react";
import "./Window.css";
import { useDraggable } from "@dnd-kit/react";

interface WindowProps {
    onClose: () => void;
    id: string;
    title: string;
    children: React.ReactNode;
    width?: string;
    position: { x: number; y: number };
}
function Window({
    onClose,
    id,
    title,
    children,
    width = "600px",
    position,
}: WindowProps) {
    const { ref, isDragging } = useDraggable({
        id: `${id}-window`,
    });

    return (
        <div
            ref={ref}
            className="window-popup"
            style={{
                minWidth: width,
                position: "absolute",
                left: position.x,
                top: position.y,
                zIndex: isDragging ? 1000 : 10,
            }}
            aria-label={title}
        >
            <div className="titlebar">
                <button
                    className="close"
                    onClick={onClose}
                    aria-label="Close window"
                >
                    <img src="icons/close.svg" alt="" />
                </button>
                <span className="title">{title}</span>
            </div>

            <div className="content">{children}</div>
        </div>
    );
}

export default Window;
