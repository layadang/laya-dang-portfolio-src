/**
 * @file Media.tsx.
 * @description Renders "media" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Media(): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const mediaIcon: IconType = {
        id: "media",
        fileName: "folder",
        label: "media",
        defaultPosition: {
            x: 1000,
            y: 250,
        },
    };

    const defaultWindowPosition = {
        x: 200,
        y: 400,
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    title="media"
                    width="800px"
                    defaultPosition={defaultWindowPosition}
                >
                    <div className="media-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={mediaIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
            />
        </>
    );
}

export default Media;
