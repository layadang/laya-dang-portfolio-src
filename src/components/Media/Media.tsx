/**
 * @file Mail.tsx.
 * @description Renders "mail" icon.
 */

import Icon, { IconType } from "../Icon/Icon";

function Media(): React.JSX.Element {
    const mediaIcon: IconType = {
        id: "media",
        fileName: "folder",
        label: "media",
        defaultPosition: {
            // Top right-ish
            x: 1321,
            y: -150,
        },
    };
    return (
        <>
            <Icon icon={mediaIcon} />
        </>
    );
}

export default Media;
