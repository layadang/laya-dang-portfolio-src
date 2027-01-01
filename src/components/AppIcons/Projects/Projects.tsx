/**
 * @file Projects.tsx.
 * @description Renders "projects" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Projects({position}: {position: { x: number; y: number };}): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const mediaIcon: IconType = {
        id: "projects",
        fileName: "folder",
        label: "projects",
    };

    const defaultWindowPosition = {
        x: 200,
        y: 200,
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    title="projects"
                    width="750px"
                    defaultPosition={defaultWindowPosition}
                >
                    <div className="projects-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={mediaIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
                position={position}
            />
        </>
    );
}

export default Projects;
