import "../styles/Navbar.css";

type NavLink = {
    label: string;
    href: string;
    external?: boolean;
};

const EMAIL = "Josh.Toloza@gmail.com";

const navLinks: NavLink[] = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    {
        label: "GitHub ↗",
        href: "https://github.com/jdtoloza",
        external: true
    }
];

export default function Navbar() {
    return (
        <nav className="navbar" aria-label="Main navigation">

            {/* Brand and Contact Information */}

            <div className="navbar-brand">

                <a href="#home" className="navbar-logo">
                    JDT
                </a>

                <span
                    className="navbar-brand-divider"
                    aria-hidden="true"
                />

                <a
                    href={`mailto:${EMAIL}`}
                    className="navbar-email"
                >
                    {EMAIL}
                </a>

            </div>

            {/* Navigation Links */}

            <div className="navbar-links">

                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                    >
                        {link.label}
                    </a>
                ))}

            </div>

        </nav>
    );
}