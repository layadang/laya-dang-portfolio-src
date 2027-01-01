/**
 * @file Music.tsx.
 * @description Renders "music" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Music({position}: {position: { x: number; y: number };}): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const musicIcon: IconType = {
        id: "music",
        fileName: "music",
        label: "music",
    };

    const defaultWindowPosition = {
        x: 0,
        y: 600,
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    title="music"
                    width="500px"
                    defaultPosition={defaultWindowPosition}
                >
                    <div className="music-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={musicIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
                position={position}
            />
        </>
    );
}

export default Music;
