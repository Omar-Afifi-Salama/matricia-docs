import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router";
import "../css/Navbar.css";

function useIsMobile(breakpoint = 640) {
    // 1. Initial state is already calculated correctly here on first render
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth <= breakpoint : false,
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`);
        const handleChange = (e) => setIsMobile(e.matches);

        // 2. Only subscribe to updates when screen dimensions actually change
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [breakpoint]);

    return isMobile;
}

export default function Navbar() {
    const isMobile = useIsMobile(640);

    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    return (
        <header className="wrapper">
            <nav className="main-navbar">
                <Link to="/" className="brand">
                    Matricia
                </Link>
                {!isMobile ? (
                    <ul className="nav-list">
                        <li>
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive ? "nav-link selected" : "nav-link"
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/docs"
                                className={({ isActive }) =>
                                    isActive ? "nav-link selected" : "nav-link"
                                }
                            >
                                Docs
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    isActive ? "nav-link selected" : "nav-link"
                                }
                            >
                                About
                            </NavLink>
                        </li>
                        <li>
                            <a
                                href="https://github.com/Omar-Afifi-Salama/Matricia"
                                target="_blank"
                                rel="noreferrer"
                                className="github-link"
                                aria-label="GitHub Repository"
                            >
                                {/* Simple GitHub Icon SVG */}
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                            </a>
                        </li>
                    </ul>
                ) : (
                    <>
                        {/* Hamburger / Close Toggle Button (Mobile Only) */}
                        <button
                            className="menu-toggle"
                            onClick={toggleMenu}
                            aria-label="Toggle Navigation Menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? (
                                /* Close Icon (X) */
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            ) : (
                                /* Hamburger Icon */
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="4" y1="6" x2="20" y2="6" />
                                    <line x1="4" y1="12" x2="20" y2="12" />
                                    <line x1="4" y1="18" x2="20" y2="18" />
                                </svg>
                            )}
                        </button>

                        {/* Navigation Links Container */}
                        <div className={`nav-menu ${isOpen ? "open" : ""}`}>
                            <ul className="nav-list">
                                <li>
                                    <NavLink
                                        to="/"
                                        className={({ isActive }) =>
                                            isActive
                                                ? "nav-link selected"
                                                : "nav-link"
                                        }
                                        onClick={closeMenu}
                                    >
                                        Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/docs"
                                        className={({ isActive }) =>
                                            isActive
                                                ? "nav-link selected"
                                                : "nav-link"
                                        }
                                        onClick={closeMenu}
                                    >
                                        Docs
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/about"
                                        className={({ isActive }) =>
                                            isActive
                                                ? "nav-link selected"
                                                : "nav-link"
                                        }
                                        onClick={closeMenu}
                                    >
                                        About
                                    </NavLink>
                                </li>
                                <li>
                                    <a
                                        href="https://github.com/your-username/matricia"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="github-link"
                                        aria-label="GitHub Repository"
                                        onClick={closeMenu}
                                    >
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                        </svg>
                                        <span className="github-text">
                                            GitHub
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </>
                )}
            </nav>
        </header>
    );
}
