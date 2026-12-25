import type { CSSProperties, ReactNode } from "react";

import {
    SiJavascript,
    SiTypescript,
    SiReact,
    SiNodedotjs,
    SiExpress,
    SiPython,
    SiFlask,
    SiDocker,
    SiGit
} from "react-icons/si";

import {
    Database,
    Network
} from "lucide-react";

import "../styles/TechMarquee.css";

interface Technology {
    name: string;
    icon: ReactNode;
    color: string;
}

const technologies: Technology[] = [
    {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "#F7DF1E"
    },
    {
        name: "TypeScript",
        icon: <SiTypescript />,
        color: "#3178C6"
    },
    {
        name: "React",
        icon: <SiReact />,
        color: "#61DAFB"
    },
    {
        name: "Node.js",
        icon: <SiNodedotjs />,
        color: "#5FA04E"
    },
    {
        name: "Express.js",
        icon: <SiExpress />,
        color: "#FFFFFF"
    },
    {
        name: "Python",
        icon: <SiPython />,
        color: "#3776AB"
    },
    {
        name: "Flask",
        icon: <SiFlask />,
        color: "#FFFFFF"
    },
    {
        name: "SQL",
        icon: <Database />,
        color: "#A3E6A5"
    },
    {
        name: "REST APIs",
        icon: <Network />,
        color: "#A3E6A5"
    },
    {
        name: "Docker",
        icon: <SiDocker />,
        color: "#2496ED"
    },
    {
        name: "Quickbase",
        icon: (
            <span
                className="marquee-brand-logo"
                style={{
                    maskImage: `url("${import.meta.env.BASE_URL}logos/quickbase.svg")`
                }}
            />
        ),
        color: "#2C9382"
    },
    {
        name: "Workato",
        icon: (
            <span
                className="marquee-brand-logo"
                style={{
                    maskImage: `url("${import.meta.env.BASE_URL}logos/workato.svg")`
                }}
            />
        ),
        color: "#00D4D8"
    },
    {
        name: "Git",
        icon: <SiGit />,
        color: "#F05032"
    }
];


// TECHNOLOGY MARQUEE

export default function TechMarquee() {
    return (
        <section
            className="technology-marquee"
            aria-label="Technology stack"
        >

            <div className="marquee" tabIndex={0}>

                <div className="marquee-track">

                    {/* Duplicate groups for seamless infinite scrolling */}

                    {[0, 1].map((group) => (

                        <div
                            className="marquee-group"
                            key={group}
                            aria-hidden={group === 1 ? true : undefined}
                        >

                            {technologies.map((technology) => (

                                <div
                                    className="marquee-technology"
                                    key={technology.name}
                                    style={{
                                        "--brand-color": technology.color
                                    } as CSSProperties}
                                >

                                    {/* Technology Icon */}

                                    <div
                                        className="marquee-technology-icon"
                                        aria-hidden="true"
                                    >
                                        {technology.icon}
                                    </div>

                                    {/* Technology Name */}

                                    <span className="marquee-technology-name">
                                        {technology.name}
                                    </span>

                                </div>

                            ))}

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}