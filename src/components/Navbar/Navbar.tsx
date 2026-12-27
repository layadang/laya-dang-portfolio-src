/**
 * @file Navbar.tsx.
 * @description Renders top "navigation" menu.
 */

import React from "react";

import "./Navbar.css";

const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <div className="navbar-left">
                <span className="menu-item menu-icon">
                    <img src="logo.svg" />
                </span>
                <span className="menu-item">
                    <b>laya's portfolio</b>
                </span>
                <span className="menu-item">source</span>
                <span className="menu-item">help</span>
            </div>
            <div className="navbar-right">
                <span className="menu-item menu-icon">
                    <img src="icons/volume.svg" />
                </span>
                <span className="menu-item">sat 22 nov 12:54 pm</span>
            </div>
        </nav>
    );
};

export default Navbar;
