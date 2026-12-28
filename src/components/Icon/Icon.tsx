/**
 * @file Icon.tsx.
 * @description Generic component to render a single app icon.
 */

import React, { useRef } from "react";
import DraggableComponent from "../Draggable/Draggable";

import "./Icon.css";

export interface IconType {
    id: string;
    fileName: string;
    label: string;
    defaultPosition: {
        x: number;
        y: number;
    };
}

function Icon({
    icon,
    onClick,
}: {
    icon: IconType;
    onClick?: () => void;
}): React.JSX.Element {
    const moved = useRef(false);
    return (
        <DraggableComponent defaultPosition={icon.defaultPosition}>
            <div
                className="icon"
                onMouseDown={() => {
                    moved.current = false;
                }}
                onMouseMove={() => {
                    moved.current = true;
                }}
                onClick={() => {
                    if (!moved.current) {
                        onClick?.();
                    }
                }}
            >
                <img
                    src={`icons/app-icons/${icon.fileName}.svg`}
                    alt={icon.label}
                    draggable="false"
                />
                <span className="icon-label">{icon.label}</span>
            </div>
        </DraggableComponent>
    );
}

export default Icon;
