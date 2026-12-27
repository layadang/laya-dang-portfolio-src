/**
 * @file Mail.tsx.
 * @description Renders "mail" icon.
 */

import Icon, { IconType } from "../Icon/Icon";

function Projects(): React.JSX.Element {
    const mediaIcon: IconType = {
        id: "projects",
        fileName: "folder",
        label: "projects",
        defaultPosition: {
            // Top right-ish
            x: 1330,
            y: -70,
        },
    };
    return (
        <>
            <Icon icon={mediaIcon} />
        </>
    );
}

export default Projects;
