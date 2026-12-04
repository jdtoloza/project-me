import "../styles/Navbar.css";

type NavLink = {
    label: string;
    href: string;
};

const navLinks: NavLink[] = [
    { label: "About", href : "#about"},
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience"},
    { label: "Contact", href: "#contact"},

];

function Navbar() {
    return (
        <nav className="navbar">
            <a href="#home" className="navbar-logo">
                josh.dev
            </a>

            <div className="navbar-links">
                {navLinks.map((link) => (
                    <a key={link.href} href={link.href}>
                        {link.label}
                    </a>
                ))}
            </div>
           
        </nav>
    )
}



export default Navbar;