import { useEffect, useState } from "react";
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

    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {

        const handleScroll = () => {

            const navbar = document.querySelector(".navbar");
            const offset = (navbar?.getBoundingClientRect().height ?? 0) + 60;

            const sections = navLinks
                .filter((link) => !link.external)
                .map((link) => link.href.substring(1));

            let currentSection = "";

            for (const sectionId of sections) {

                const section = document.getElementById(sectionId);

                if (
                    section &&
                    section.getBoundingClientRect().top <= offset
                ) {
                    currentSection = sectionId;
                }

            }

            // Highlight the last section when reaching the page bottom.

            const documentHeight = document.documentElement.scrollHeight;

            const isAtBottom =
                documentHeight > window.innerHeight &&
                window.scrollY + window.innerHeight >= documentHeight - 10;

            if (isAtBottom) {
                currentSection = sections[sections.length - 1] ?? "";
            }

            setActiveSection(currentSection);

        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        window.addEventListener("resize", handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };

    }, []);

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

                {navLinks.map((link) => {

                    const isActive =
                        !link.external &&
                        activeSection === link.href.substring(1);

                    return (
                        <a
                            key={link.href}
                            href={link.href}
                            className={
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            aria-current={isActive ? "location" : undefined}
                        >
                            {link.label}
                        </a>
                    );

                })}

            </div>

        </nav>
    );
}