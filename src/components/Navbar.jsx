import dnLogo from "../assets/DN-logo.png";

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="logo">
                <img
                    src={dnLogo}
                    alt="DataNest Logo"
                    className="navbar-logo"
                />
            </div>

            <div className="nav-right">
                <span className="app-badge">Student Management</span>
            </div>
        </nav>
    );
}

export default Navbar;