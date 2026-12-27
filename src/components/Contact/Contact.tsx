/**
 * @file Contact.tsx.
 * @description Renders "contact card" icon.
 */

import Icon, { IconType } from "../Icon/Icon";

function Contact(): React.JSX.Element {
    const contactIcon: IconType = {
        id: "contact",
        fileName: "contact",
        label: "me",
        defaultPosition: {
            // Bottom right-ish
            x: 1200,
            y: 600,
        },
    };
    return (
        <>
            <Icon icon={contactIcon} />
        </>
    );
}

export default Contact;
