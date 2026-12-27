/**
 * @file music.tsx.
 * @description Renders "music" icon.
 */

import Icon, { IconType } from "../Icon/Icon";

function Music(): React.JSX.Element {
    const musicIcon: IconType = {
        id: "music",
        fileName: "music",
        label: "music",
        defaultPosition: {
            // Bottom left-ish
            x: 100,
            y: 350,
        },
    };
    return (
        <>
            <Icon icon={musicIcon} />
        </>
    );
}

export default Music;
