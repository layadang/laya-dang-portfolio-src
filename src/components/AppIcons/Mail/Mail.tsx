/**
 * @file Mail.tsx.
 * @description Renders "mail" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

function Mail({
    position,
}: {
    position: {
        icon: { x: number; y: number };
        window: { x: number; y: number };
    };
}): React.JSX.Element {
    const [openWindow, setOpenWindow] = useState(false);

    const mailIcon: IconType = {
        id: "mail",
        fileName: "mail",
        label: "email",
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    id="mail"
                    title="send me an email"
                    width="500px"
                    position={position.window}
                >
                    <div className="mail-content">
                        this component is under construction...
                    </div>
                </Window>{" "}
            </Activity>
            <Icon
                icon={mailIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
                position={position.icon}
            />
        </>
    );
}

export default Mail;
