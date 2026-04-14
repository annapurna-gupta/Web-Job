import React from 'react';
import './components.css';

const Navbar = () => {

    const listItems = ["About", "Jobs", "Notes"];
    return (
        <div className="navbar">
            Logo
            <ul className="nav-links">
                {listItems.map((item) => (
                    <li>
                        {item}
                    </li>
                ))}
            </ul>
            <button className="nav-links-button">contact</button>
        </div>

    )
}

export default Navbar;
