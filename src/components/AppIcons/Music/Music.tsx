/**
 * @file Music.tsx.
 * @description Renders "music" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Music({
    position,
}: {
    position: {
        icon: { x: number; y: number };
        window: { x: number; y: number };
    };
}): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const musicIcon: IconType = {
        id: "music",
        fileName: "music",
        label: "music",
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    id="music"
                    title="music"
                    width="500px"
                    position={position.window}
                >
                    <div className="music-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={musicIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
                position={position.icon}
            />
        </>
    );
}

export default Music;
