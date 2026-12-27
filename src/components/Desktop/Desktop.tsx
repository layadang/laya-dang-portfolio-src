/**
 * @file Desktop.tsx.
 * @description Renders main desktop with navbar and app icons.
 */

import React from "react";
import Icon, { IconType } from "../Icon/Icon";
import Navbar from "../Navbar/Navbar";

import "./Desktop.css";
import Mail from "../Icon/Mail/Mail";
import Music from "../Icon/Music/Music";
import Contact from "../Icon/Contact/Contact";
import Media from "../Icon/Media/Media";
import Projects from "../Icon/Projects/Projects";

const Desktop: React.FC = () => {
    return (
        <div className="desktop">
            <Navbar />
            <Contact />
            <Mail />
            <Music />
            <Media />
            <Projects />
        </div>
    );
};

export default Desktop;
