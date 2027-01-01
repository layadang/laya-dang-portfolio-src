/**
 * @file Icon.tsx.
 * @description Generic component to render a single app icon.
 */

import React from "react";
import { useDraggable } from "@dnd-kit/react";

import "./Icon.css";

export interface IconType {
    id: string;
    fileName: string;
    label: string;
}

interface IconProps {
    icon: IconType;
    onClick?: () => void;
    position: { x: number; y: number };
}

function Icon({ icon, onClick, position }: IconProps): React.JSX.Element {
    const { ref, isDragging } = useDraggable({
        id: `${icon.id}-icon`,
    });

    return (
        <button
            ref={ref}
            className="icon"
            onClick={() => {
                if (!isDragging) {
                    onClick?.();
                }
            }}
            style={{
                position: "absolute",
                left: position.x,
                top: position.y,
                cursor: isDragging ? "grabbing" : "grab",
            }}
        >
            <img
                src={`icons/app-icons/${icon.fileName}.svg`}
                alt={icon.label}
                draggable={false}
            />
            <span className="icon-label">{icon.label}</span>
        </button>
    );
}

export default Icon;
