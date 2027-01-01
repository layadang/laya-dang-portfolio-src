/**
 * @file Window.tsx.
 * @description Generic window component
 */

import React, { useEffect, useState } from "react";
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
    const elementRef = React.useRef<HTMLDivElement | null>(null);

    const { ref, isDragging } = useDraggable({
        id: `${id}-window`,
    });

    const [size, setSize] = React.useState({ width: 0, height: 0 });

    const setRefs = React.useCallback(
        (element: HTMLDivElement | null) => {
            elementRef.current = element;
            ref(element);
        },
        [ref],
    );

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const observer = new ResizeObserver(([entry]) => {
            setSize({
                width: entry.borderBoxSize[0].inlineSize,
                height: entry.borderBoxSize[0].blockSize,
            });
        });

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    const x = Math.max(0, Math.min(position.x, window.innerWidth - size.width));

    const y = Math.max(
        0,
        Math.min(position.y, window.innerHeight - size.height),
    );

    return (
        <div
            ref={setRefs}
            className="window-popup"
            style={{
                minWidth: width,
                position: "fixed",
                left: x,
                top: y,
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
