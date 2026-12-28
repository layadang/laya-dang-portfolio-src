/**
 * @file Icon.tsx.
 * @description Generic component to render a single app icon.
 */

import React from "react";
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
    return (
        <>
            <DraggableComponent defaultPosition={icon.defaultPosition}>
                <div className="icon" onClick={onClick}>
                    <img
                        src={`icons/app-icons/${icon.fileName}.svg`}
                        alt={icon.label}
                        draggable="false"
                    />
                    <span className="icon-label">{icon.label}</span>
                </div>
            </DraggableComponent>
        </>
    );
}

export default Icon;
