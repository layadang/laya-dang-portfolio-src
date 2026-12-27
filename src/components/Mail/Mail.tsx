/**
 * @file Mail.tsx.
 * @description Renders "mail" icon.
 */

import Icon, { IconType } from "../Icon/Icon";

function Mail(): React.JSX.Element {
    const mailIcon: IconType = {
        id: "mail",
        fileName: "mail",
        label: "email",
        defaultPosition: {
            // Top left-ish
            x: 200,
            y: 200,
        },
    };
    return (
        <>
            <Icon icon={mailIcon} />
        </>
    );
}

export default Mail;
