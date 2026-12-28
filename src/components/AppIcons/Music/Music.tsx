/**
 * @file Music.tsx.
 * @description Renders "music" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Music(): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const musicIcon: IconType = {
        id: "music",
        fileName: "music",
        label: "music",
        defaultPosition: {
            // Bottom left-ish
            x: 10,
            y: 675,
        },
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
            />
        </>
    );
}

export default Music;
