/**
 * @file Desktop.tsx.
 * @description Renders main desktop with navbar and app icons.
 */

import React from "react";
import Navbar from "../Navbar/Navbar";

import "./Desktop.css";
import Mail from "../Mail/Mail";
import Music from "../Music/Music";
import Contact from "../Contact/Contact";
import Media from "../Media/Media";
import Projects from "../Projects/Projects";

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
