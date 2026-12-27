/**
 * @file Desktop.tsx.
 * @description Renders main desktop with navbar and app icons.
 */

import React from "react";
import Icon, { IconType } from "../Icon/Icon";
import Navbar from "../Navbar/Navbar";

import "./Desktop.css";

const Desktop: React.FC = () => {
    const icons: IconType[] = [
        { id: "finder", name: "finder", defaultPosition: { x: 72, y: 85 } },
        { id: "trash", name: "trash", defaultPosition: { x: 1350, y: 525 } },
        {
            id: "folder-1",
            name: "projects",
            defaultPosition: { x: 1321, y: -100 },
        },
        {
            id: "folder-2",
            name: "experience",
            defaultPosition: { x: 1330, y: -70 },
        },
        { id: "mail", name: "mail", defaultPosition: { x: 200, y: 200 } },
        { id: "itunes", name: "music", defaultPosition: { x: 100, y: -50 } },
        {
            id: "internet-explorer",
            name: "internet",
            defaultPosition: { x: 1200, y: -100 },
        },
        { id: "notes", name: "notes", defaultPosition: { x: 1120, y: -50 } },
    ];

    return (
        <div className="desktop">
            <Navbar />
            {icons.map((icon) => (
                <Icon icon={icon} />
            ))}
        </div>
    );
};

export default Desktop;
