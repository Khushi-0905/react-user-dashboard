import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Button, Nav } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHome, faUsers, faTags, faListAlt, faGlobe, faMap,
    faBars, faCity, faFolder, faChevronDown, faChevronUp, faBell,
    faSignOut, faIdBadge, faCog, faHistory, faSun, faMoon, faLaptop
} from "@fortawesome/free-solid-svg-icons";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/logout";
import WeatherWidget from "../Components/weather/WeatherWidget";

const Layout = () => {
    const [hoveredItem, setHoveredItem] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [showMasterMenu, setShowMasterMenu] = useState(false);

    // theme state (default = light)
    const [theme, setTheme] = useState("light");

    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    // dynamic colors for themes
    const colors = {
        light: {
            text: "#222",
            icon: "#444",
            hoverBg: "rgba(13,110,253,0.1)",
            activeBg: "#5f7aa2",
            activeText: "#fff",
        },
        dark: {
            text: "#e0e0e0",
            icon: "#cfcfcf",
            hoverBg: "rgba(255,255,255,0.1)",
            activeBg: "#375a7f",
            activeText: "#fff",
        }
    };

    const currentColors = colors[theme === "system"
        ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
        : theme
    ];

    const masterMenuItems = [
        { name: "User", path: "/user", icon: faUsers },
        { name: "Category", path: "/category", icon: faTags },
        { name: "SubCategory", path: "/subcategory", icon: faListAlt },
        { name: "Country", path: "/country", icon: faGlobe },
        { name: "State", path: "/state", icon: faMap },
        { name: "City", path: "/city", icon: faCity },
    ];

    // Sidebar auto-close on route change
    useEffect(() => {
        if (masterMenuItems.some(item => item.path === location.pathname)) {
            setShowMasterMenu(true);
        }
    }, [location.pathname]);

    // Apply theme dynamically
    useEffect(() => {
        const applyTheme = () => {
            let finalTheme = theme;
            if (theme === "system") {
                finalTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            }
            document.documentElement.setAttribute("data-bs-theme", finalTheme);
        };

        applyTheme();

        if (theme === "system") {
            const mq = window.matchMedia("(prefers-color-scheme: dark)");
            mq.addEventListener("change", applyTheme);

            // cleanup for theme listener
            return () => mq.removeEventListener("change", applyTheme);
        }
    }, [theme]);


    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    const handleMasterClick = () => {
        if (!isSidebarOpen) setIsSidebarOpen(true);
        setShowMasterMenu(!showMasterMenu);
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div>
            {/* HEADER */}
            <header
                style={{
                    position: "fixed",
                    top: 0,
                    left: isSidebarOpen ? "200px" : "70px",
                    right: 0,
                    height: "60px",
                    backgroundColor: "var(--bs-body-bg)",
                    borderBottom: "1px solid #ddd",
                    zIndex: 1000,
                    padding: "10px 20px",
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    gap: "20px",
                }}
            >
                {/* Theme Dropdown */}
                <div className="dropdown">
                    <button
                        className="btn d-flex align-items-center"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        style={{
                            backgroundColor: "transparent",
                            border: "none",
                            color: currentColors.text,
                            fontSize: "1.2rem"
                        }}
                    >
                        {theme === "light" ? (
                            <FontAwesomeIcon icon={faSun} />
                        ) : theme === "dark" ? (
                            <FontAwesomeIcon icon={faMoon} />
                        ) : (
                            <FontAwesomeIcon icon={faLaptop} />
                        )}
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end shadow mt-3 p-2" style={{ borderRadius: "10px" }}>
                        {/* Light */}
                        <li className="mb-1">
                            <button
                                className="dropdown-item d-flex align-items-center gap-2 rounded px-3 py-2"
                                onClick={() => setTheme("light")}
                                style={{
                                    color: theme === "light" ? currentColors.activeText : currentColors.text,
                                    backgroundColor: theme === "light" ? currentColors.activeBg : "transparent",
                                    fontWeight: theme === "light" ? "bold" : "normal"
                                }}
                                onMouseEnter={() => {
                                }}
                            >
                                <FontAwesomeIcon icon={faSun} /> Light
                            </button>
                        </li>

                        {/* Dark */}
                        <li className="mb-1">
                            <button
                                className="dropdown-item d-flex align-items-center gap-2 rounded px-3 py-2"
                                onClick={() => setTheme("dark")}
                                style={{
                                    color: theme === "dark" ? currentColors.activeText : currentColors.text,
                                    backgroundColor: theme === "dark" ? currentColors.activeBg : "transparent",
                                    fontWeight: theme === "dark" ? "bold" : "normal"
                                }}
                            >
                                <FontAwesomeIcon icon={faMoon} /> Dark
                            </button>
                        </li>

                        {/* System */}
                        <li>
                            <button
                                className="dropdown-item d-flex align-items-center gap-2 rounded px-3 py-2"
                                onClick={() => setTheme("system")}
                                style={{
                                    color: theme === "system" ? currentColors.activeText : currentColors.text,
                                    backgroundColor: theme === "system" ? currentColors.activeBg : "transparent",
                                    fontWeight: theme === "system" ? "bold" : "normal"
                                }}
                            >
                                <FontAwesomeIcon icon={faLaptop} /> System
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Notification Bell */}
                <div className="dropdown">
                    <Button
                        variant="link"
                        className="position-relative dropdown-toggle"
                        style={{
                            backgroundColor: "transparent",
                            border: "none",
                            color: currentColors.text,
                            fontSize: "1.2rem"
                        }}
                        id="notificationDropdown"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <FontAwesomeIcon icon={faBell} />
                    </Button>

                    <ul
                        className="dropdown-menu dropdown-menu-end shadow"
                        aria-labelledby="notificationDropdown"
                        style={{
                            minWidth: "260px",
                            borderRadius: "12px",
                            backgroundColor: "rgba(255,255,255,0.95)", // transparent theme
                        }}
                    >
                        <li className="dropdown-header fw-bold text-center text-secondary">
                            Notifications
                        </li>
                        <li><hr className="dropdown-divider" /></li>

                        {/* Example active item */}
                        <li>
                            <a
                                className="dropdown-item text-white"
                                href="#"
                                style={{ backgroundColor: "#5F7AA2" }}
                            >
                                New user registered
                            </a>
                        </li>

                        {/* Hover effect items */}
                        <li>
                            <a
                                className="dropdown-item"
                                href="#"
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.backgroundColor = "rgba(95,122,162,0.2)")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.backgroundColor = "transparent")
                                }
                            >
                                Server backup completed
                            </a>
                        </li>

                        <li>
                            <a
                                className="dropdown-item"
                                href="#"
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.backgroundColor = "rgba(95,122,162,0.2)")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.backgroundColor = "transparent")
                                }
                            >
                                You have 3 pending tasks
                            </a>
                        </li>

                        <li><hr className="dropdown-divider" /></li>
                        <li>
                            <a className="dropdown-item text-center text-primary fw-semibold" href="#">
                                View all
                            </a>
                        </li>
                    </ul>
                </div>


                {/* Weather Widget */}
                <WeatherWidget theme={theme} />

                {/* Profile Dropdown */}
                <div className="dropdown ms-3">
                    <button
                        className="btn dropdown-toggle d-flex align-items-center"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        style={{ backgroundColor: "transparent", border: "none", color: currentColors.text }}
                    >
                        {/* Avatar + Online Status */}
                        <div className="position-relative d-inline-block me-2">
                            <img
                                src="https://images.unsplash.com/photo-1750055449467-6a488edd16a2?w=600&auto=format&fit=crop&q=60"
                                alt="User"
                                className="rounded-circle"
                                style={{ width: "40px", height: "40px", objectFit: "cover" }}
                            />
                            <span
                                className="position-absolute bottom-0 end-0 border border-white rounded-circle"
                                style={{ width: "11px", height: "11px", backgroundColor: "#28C76F" }}
                            ></span>
                        </div>

                        <span className="fw-semibold">{user?.name || "Profile"}</span>
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end shadow mt-2 py-2 w-auto" data-bs-popper="static">
                        {/* Profile Header */}
                        <li>
                            <a className="dropdown-item d-flex align-items-center" href="#">
                                <div className="position-relative me-2">
                                    <img
                                        src="https://images.unsplash.com/photo-1750055449467-6a488edd16a2?w=600&auto=format&fit=crop&q=60"
                                        alt="User"
                                        className="rounded-circle"
                                        style={{ width: "40px", height: "40px", objectFit: "cover" }}
                                    />
                                    <span
                                        className="position-absolute bottom-0 end-0 border border-white rounded-circle"
                                        style={{ width: "10px", height: "10px", backgroundColor: "#28C76F" }}
                                    ></span>
                                </div>
                                <div>
                                    <h6 className="fw-semibold mb-0">{user?.name || "Profile"}</h6>
                                    <small className="text-muted">Admin</small>
                                </div>
                            </a>
                        </li>

                        <li><hr className="dropdown-divider" /></li>

                        {/* Menu Items */}
                        <li>
                            <a className="dropdown-item d-flex align-items-center gap-2 px-3 py-2" href="#">
                                <FontAwesomeIcon icon={faIdBadge} /> My Profile
                            </a>
                        </li>
                        <li>
                            <a className="dropdown-item d-flex align-items-center gap-2 px-3 py-2" href="#">
                                <FontAwesomeIcon icon={faCog} /> Settings
                            </a>
                        </li>
                        <li>
                            <a className="dropdown-item d-flex align-items-center gap-2 px-3 py-2" href="#">
                                <FontAwesomeIcon icon={faHistory} /> Activity Log
                            </a>
                        </li>

                        <li><hr className="dropdown-divider" /></li>

                        {/* Logout Button */}
                        <li>
                            <div className="d-grid px-2">
                                <a
                                    className="btn btn-sm btn-danger d-flex align-items-center justify-content-center gap-2"
                                    target="_blank"
                                    onClick={handleLogout}
                                >
                                    <FontAwesomeIcon icon={faSignOut} />
                                    <small>Logout</small>
                                </a>
                            </div>
                        </li>
                    </ul>
                </div>

            </header>

            {/* SIDEBAR */}
            <aside
                style={{
                    width: isSidebarOpen ? "200px" : "80px",
                    height: "100vh",
                    background: "var(--bs-body-bg)",
                    padding: "20px 10px",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    transition: "width 0.3s",
                    overflow: "hidden",
                    zIndex: 1001,
                    borderRight: "1px solid #ddd",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                }}
            >
                {/* Toggle Button */}
                <div style={{ marginBottom: "30px", textAlign: "center" }}>
                    <Button
                        variant="secondary"
                        onClick={toggleSidebar}
                        style={{ width: "100%" }}
                    >
                        <FontAwesomeIcon icon={faBars} />
                    </Button>
                </div>

                <Nav className="flex-column w-100">
                    {/* Home Link */}
                    <Nav.Link
                        as={NavLink}
                        to="/home"
                        end
                        style={({ isActive }) => ({
                            display: "flex",
                            alignItems: "center",
                            justifyContent: isSidebarOpen ? "flex-start" : "center",
                            color: isActive ? currentColors.activeText : currentColors.text,
                            fontWeight: isActive ? "bold" : "normal",
                            backgroundColor: isActive
                                ? currentColors.activeBg
                                : hoveredItem === "/home"
                                    ? currentColors.hoverBg
                                    : "transparent",
                            borderRadius: "5px",
                            padding: "10px",
                        })}
                        onMouseEnter={() => setHoveredItem("/home")}
                        onMouseLeave={() => setHoveredItem(null)}
                    >
                        <FontAwesomeIcon
                            icon={faHome}
                            className="me-2"
                            style={({ isActive }) => ({
                                color: isActive ? currentColors.activeText : currentColors.icon,
                            })}
                        />
                        {isSidebarOpen && "Home"}
                    </Nav.Link>

                    {/* Master Menu */}
                    <div
                        style={{ position: "relative" }}
                        onMouseEnter={() => setHoveredItem("master")}
                        onMouseLeave={() => setHoveredItem(null)}
                        onClick={handleMasterClick}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: isSidebarOpen ? "flex-start" : "center",
                                color: currentColors.text,
                                marginTop: "5px",
                                padding: "10px",
                                borderRadius: "5px",
                                cursor: "pointer",
                                backgroundColor: showMasterMenu
                                    ? currentColors.hoverBg
                                    : "transparent",
                            }}
                        >
                            <FontAwesomeIcon
                                icon={faFolder}
                                className="me-2"
                                style={{
                                    color: currentColors.icon,
                                }}
                            />
                            {isSidebarOpen && "Master"}
                            {isSidebarOpen && (
                                <FontAwesomeIcon
                                    icon={showMasterMenu ? faChevronUp : faChevronDown}
                                    style={{
                                        marginLeft: "auto",
                                        color: currentColors.text,
                                        fontSize: "0.8rem",
                                    }}
                                />
                            )}
                        </div>

                        {/* Dropdown Items */}
                        {showMasterMenu && (
                            <div style={{ paddingLeft: isSidebarOpen ? "20px" : "0" }}>
                                {masterMenuItems.map((item, index) => (
                                    <Nav.Link
                                        as={NavLink}
                                        key={index}
                                        to={item.path}
                                        style={({ isActive }) => ({
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: isSidebarOpen ? "flex-start" : "center",
                                            color: isActive ? currentColors.activeText : currentColors.text,
                                            fontWeight: isActive ? "bold" : "normal",
                                            backgroundColor: isActive
                                                ? currentColors.activeBg
                                                : hoveredItem === item.path
                                                    ? currentColors.hoverBg
                                                    : "transparent",
                                            borderRadius: "5px",
                                            marginTop: "5px",
                                            padding: "8px 20px 10px 20px",
                                        })}
                                        onMouseEnter={() => setHoveredItem(item.path)}
                                        onMouseLeave={() => setHoveredItem(null)}
                                    >
                                        <FontAwesomeIcon
                                            icon={item.icon}
                                            className="me-2"
                                            style={({ isActive }) => ({
                                                color: isActive ? currentColors.activeText : currentColors.text,
                                            })}
                                        />
                                        {isSidebarOpen && item.name}
                                    </Nav.Link>
                                ))}
                            </div>
                        )}
                    </div>
                </Nav>
            </aside>

            {/* MAIN CONTENT */}
            <main
                style={{
                    marginLeft: isSidebarOpen ? "200px" : "70px",
                    padding: "20px",
                    paddingTop: "80px",
                    transition: "margin-left 0.3s",
                }}
            >
                <Outlet />
            </main>
        </div>
    );
};
export default Layout;
