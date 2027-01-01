/**
 * @file Mail.tsx.
 * @description Renders "mail" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Mail({position}: {position: { x: number; y: number }}): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const mailIcon: IconType = {
        id: "mail",
        fileName: "mail",
        label: "email",
    };

    const defaultWindowPosition = {
        x: 200,
        y: 250,
    };

    console.log("here 2", position)

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    title="send me an email"
                    width="500px"
                    defaultPosition={defaultWindowPosition}
                >
                    <div className="mail-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={mailIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
                position={position}
            />
        </>
    );
}

export default Mail;
