/**
 * @file Contact.tsx.
 * @description Renders "contact card" icon.
 */

import { Activity, useState } from "react";
import Icon, { IconType } from "../../Icon/Icon";
import Window from "../../Window/Window";

import "./Contact.css";

function Contact(): React.JSX.Element {
    // Opened by default
    const [openWindow, setOpenWindow] = useState(true);
    const contactIcon: IconType = {
        id: "contact",
        fileName: "contact",
        label: "me",
        defaultPosition: {
            // Bottom right-ish
            x: 1250,
            y: 700,
        },
    };
    const defaultWindowPosition = {
        x: 1000,
        y: 650,
    };

    return (
        <>
            <Activity mode={openWindow ? "visible" : "hidden"}>
                <Window
                    onClose={() => setOpenWindow(false)}
                    defaultPosition={defaultWindowPosition}
                    title="contact me"
                    width="400px"
                >
                    <div className="contact-card">
                        <div>
                            <p>
                                <b>laya dang</b> (she/her)
                            </p>
                        </div>
                        <div className="contact-email contact-line">
                            <img src="icons/bullet.svg" />
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="mailto:layadang03@gmail.com"
                            >
                                layadang03@gmail.com
                            </a>
                        </div>
                        <div className="contact-linkedin contact-line">
                            <img src="icons/bullet.svg" />
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.linkedin.com/in/pd03"
                            >
                                linkedin.com/in/pd03
                            </a>
                        </div>
                    </div>
                </Window>{" "}
            </Activity>

            <Icon
                icon={contactIcon}
                onClick={() => setOpenWindow((prev) => !prev)}
            />
        </>
    );
}

export default Contact;
