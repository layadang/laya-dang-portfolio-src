/**
 * @file Desktop.tsx.
 * @description Renders main desktop with navbar and app icons.
 */

import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";

import "./Desktop.css";
import Mail from "../AppIcons/Mail/Mail";
import Music from "../AppIcons/Music/Music";
import Contact from "../AppIcons/Contact/Contact";
import Media from "../AppIcons/Media/Media";
import Projects from "../AppIcons/Projects/Projects";
import { DragDropProvider } from "@dnd-kit/react";

type Position = { x: number; y: number };

interface DesktopIcon {
    id: string;
    Component: React.ElementType;
    defaultPosition: {
        icon: Position;
        window: Position;
    };
}

const APPS: DesktopIcon[] = [
    {
        id: "contact",
        Component: Contact,
        defaultPosition: {
            icon: { x: 1250, y: 700 },
            window: { x: 100, y: 100 },
        },
    },
    {
        id: "mail",
        Component: Mail,
        defaultPosition: {
            icon: { x: 200, y: 200 },
            window: { x: 100, y: 100 },
        },
    },
    {
        id: "music",
        Component: Music,
        defaultPosition: {
            icon: { x: 20, y: 180 },
            window: { x: 100, y: 100 },
        },
    },
    {
        id: "media",
        Component: Media,
        defaultPosition: {
            icon: { x: 10, y: 675 },
            window: { x: 100, y: 100 },
        },
    },
    {
        id: "projects",
        Component: Projects,
        defaultPosition: {
            icon: { x: 1000, y: 70 },
            window: { x: 100, y: 100 },
        },
    },
];

export function Desktop(): React.JSX.Element {
    const [positions, setPositions] = useState<
        Record<string, { icon: Position; window: Position }>
    >(() =>
        Object.fromEntries(APPS.map((app) => [app.id, app.defaultPosition])),
    );

    const handleDragEnd = (event: any) => {
        const { operation } = event;

        if (!operation || !operation.position || !operation.source?.id) return;

        const id = String(operation.source.id);
        const [appId, type] = id.split("-");

        if (!positions[appId]) return;

        if (type !== "icon" && type !== "window") return;

        setPositions((prev) => ({
            ...prev,
            [appId]: {
                ...prev[appId],
                [type]: {
                    x: prev[appId][type].x + operation.transform.x,
                    y: prev[appId][type].y + operation.transform.y,
                },
            },
        }));
    };

    return (
        <div className="desktop">
            <DragDropProvider onDragEnd={handleDragEnd}>
                <Navbar />

                {APPS.map((App) => (
                    <App.Component
                        key={App.id}
                        id={App.id}
                        position={positions[App.id]}
                    />
                ))}
            </DragDropProvider>
        </div>
    );
}
export default Desktop;
