/**
 * @file Icon.tsx.
 * @description Generic component to render a single app icon.
 */

import React from "react";
import DraggableComponent from "../Draggable/Draggable";

import "./Icon.css";

export interface IconType {
    id: string;
    name: string;
    defaultPosition: {
        x: number;
        y: number;
    };
}

function Icon({ icon }: { icon: IconType }): React.JSX.Element {
    return (
        <>
            <DraggableComponent defaultPosition={icon.defaultPosition}>
                <div className="icon">
                    <img
                        src={`/app-icons/${icon.id}.png`}
                        alt={icon.name}
                        draggable="false"
                    />
                    <span className="icon_label">{icon.name}</span>
                </div>
            </DraggableComponent>
        </>
    );
}

export default Icon;
