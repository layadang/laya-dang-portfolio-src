/**
 * @file Window.tsx.
 * @description Generic window component
 */

import React from "react";
import "./Window.css";
import DraggableComponent from "../Draggable/Draggable";

interface WindowProps {
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    width?: string;
    defaultPosition?: {
        x: number;
        y: number;
    };
}
function Window({
    onClose,
    title = "Untitled Window",
    children,
    width = "600px",
    defaultPosition = {
        x: 400,
        y: 400,
    },
}: WindowProps) {
    return (
        <DraggableComponent
            name="window"
            defaultPosition={defaultPosition}
            bringToFront
        >
            <div className="overlay" style={{ minWidth: width }}>
                <div
                    className="window-popup"
                    style={{ minWidth: width }}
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
            </div>
        </DraggableComponent>
    );
}

export default Window;
