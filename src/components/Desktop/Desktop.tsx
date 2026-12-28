/**
 * @file Desktop.tsx.
 * @description Renders main desktop with navbar and app icons.
 */

import React from "react";
import Navbar from "../Navbar/Navbar";

import "./Desktop.css";
import Mail from "../AppIcons/Mail/Mail";
import Music from "../AppIcons/Music/Music";
import Contact from "../AppIcons/Contact/Contact";
import Media from "../AppIcons/Media/Media";
import Projects from "../AppIcons/Projects/Projects";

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
