import React from 'react';
import { NavLink } from 'react-router-dom';


const NavBar = () => {
    const linkClass = ({ isActive }) =>
        isActive ? 'nav-link active fw-semibold text-success' : 'nav-link text-primary';

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark   shadow-sm sticky-top">
            {/* Custom Image Logo */}
            <NavLink to="/" className="navbar-brand d-flex align-items-center">
                    <img 
                        src="logo2.png" 
                        alt="HustleLink Logo" 
                        style={{ 
                            width: '100px',   // Fixed Width
                            height: '50px',  // Fixed Height (ensures circle)
                            borderRadius: '50%', // Perfect Circle
                            objectFit: 'cover',   // Prevents stretching
                            marginRight: '12px',  // Space between logo and text
                            border: '1.5px solid #00f2fe', // Matching cyan glow
                            boxShadow: '0 0 10px rgba(0, 242, 254, 0.5)' // Soft glow effect
                        }} 
                    />
            </NavLink>
            {/* mobile toggle for the hamburger menu */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item text-light">
                            <NavLink end to="/" className={linkClass}>
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item text-light">
                            <NavLink to="/signup" className={linkClass}>
                                Sign Up
                            </NavLink>
                        </li>
                        <li className="nav-item text-light">
                            <NavLink to="/signin" className={linkClass}>
                                Sign In
                            </NavLink>
                        </li>
                        <li className="nav-item text-light">
                            <NavLink to="/tasks" className={linkClass}>
                                Tasks
                            </NavLink>
                        </li>
                       <li className="nav-item text-light">
                            <NavLink to="/withdraw" className={linkClass}>
                                Withdraw
                            </NavLink>
                        </li>


                    </ul>
                </div>
            
        </nav>
    );
};

export default NavBar;
