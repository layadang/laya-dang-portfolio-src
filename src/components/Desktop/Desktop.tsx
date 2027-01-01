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
  defaultPosition: Position;
}

const ICONS: DesktopIcon[] = [
  { id: "contact", Component: Contact, defaultPosition: { x: 1250, y: 700 } },
  { id: "mail", Component: Mail, defaultPosition: { x: 200, y: 200 } },
  { id: "music", Component: Music, defaultPosition: { x: 20, y: 180 } },
  { id: "media", Component: Media, defaultPosition: { x: 10, y: 675 } },
  { id: "projects", Component: Projects, defaultPosition: { x: 1000, y: 70 } },
];

export function Desktop(): React.JSX.Element {

    const [positions, setPositions] = useState<
        Record<string, { x: number; y: number }>
    >(() =>
        Object.fromEntries(
            ICONS.map((icon) => [icon.id, icon.defaultPosition])
        )
    );

    return (
        <div className="desktop">
            <DragDropProvider
            onDragEnd={(event) => {
                console.log("DRAG END")
                const { operation } = event;
                console.log(operation)
                // console.log(JSON.stringify(positions))

                if (!operation || !operation.position || !operation.source?.id) return;
                const id = String(operation.source.id);
                console.log("1 laya", id)
                if (!ICONS.some((icon) => icon.id === id)) return;

                setPositions((prev) => ({
                    ...prev,
                    [id]: {
                    x: prev[id].x + operation.transform.x,
                    y: prev[id].y + operation.transform.y,
                    },
                }));
            }}
            >
                <Navbar />
                {ICONS.map((Icon) => {
                    console.log(Icon.id, positions[Icon.id])
                    return <Icon.Component key={Icon.id} position={positions[Icon.id]}/>
                })}
            </DragDropProvider>
        </div>
    );
}

export default Desktop;
