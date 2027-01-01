/**
 * @file Projects.tsx.
 * @description Renders "projects" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Projects({
    position,
}: {
    position: {
        icon: { x: number; y: number };
        window: { x: number; y: number };
    };
}): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const mediaIcon: IconType = {
        id: "projects",
        fileName: "folder",
        label: "projects",
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    id="projects"
                    title="projects"
                    width="750px"
                    position={position.window}
                >
                    <div className="projects-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={mediaIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
                position={position.icon}
            />
        </>
    );
}

export default Projects;
