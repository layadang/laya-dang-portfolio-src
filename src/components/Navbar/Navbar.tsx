/**
 * @file Navbar.tsx.
 * @description Renders top "navigation" menu.
 */

import React, { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar(): React.JSX.Element {
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setDateTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatDate = (date: Date, mobile = false) => {
        if (mobile) {
            return date
                .toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                })
                .toLowerCase();
        }

        const weekday = date.toLocaleDateString("en-US", {
            weekday: "short",
        });
        const day = date.toLocaleDateString("en-US", {
            day: "2-digit",
        });
        const month = date.toLocaleDateString("en-US", {
            month: "short",
        });
        const time = date.toLocaleTimeString("en-US", {
            hour12: true,
        });

        return `${weekday} ${day} ${month} ${time}`.toLowerCase();
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <span className="menu-item menu-icon">
                    <img src="logo.svg" alt="Logo" />
                </span>

                <span className="menu-item portfolio-name">
                    <b>laya's portfolio</b>
                </span>

                <span className="menu-item desktop-only">source</span>

                <span className="menu-item desktop-only">help</span>
            </div>

            <div className="navbar-right">
                <span className="menu-item menu-icon">
                    <img src="icons/volume.svg" alt="Volume" />
                </span>

                <span className="menu-item desktop-date">
                    {formatDate(dateTime)}
                </span>

                <span className="menu-item mobile-date">
                    {formatDate(dateTime, true)}
                </span>
            </div>
        </nav>
    );
}

export default Navbar;
