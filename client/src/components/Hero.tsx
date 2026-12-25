import type { CSSProperties, PointerEvent } from "react";

import {
    Code2,
    Network,
    Database,
    Workflow
} from "lucide-react";

import "../styles/Hero.css";

const expertise = [
    {
        icon: Code2,
        title: "Application Development",
        description:
            "Frontend interfaces, backend logic, and end-to-end application delivery."
    },
    {
        icon: Network,
        title: "API & Systems Integration",
        description:
            "Connecting enterprise platforms through REST APIs, webhooks, and event-driven workflows."
    },
    {
        icon: Database,
        title: "Data & Software Architecture",
        description:
            "Relational data modeling, MVC architecture, and modular application design."
    },
    {
        icon: Workflow,
        title: "Workflow Automation",
        description:
            "Engineering solutions that eliminate manual processes and improve operational efficiency."
    }
];


// CURSOR-FOLLOWING SPOTLIGHT

function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
) {

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();

    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    card.style.setProperty("--pointer-x", `${x}px`);
    card.style.setProperty("--pointer-y", `${y}px`);
}


// HERO COMPONENT

function Hero() {
    return (
        <section className="hero">

            {/* Hero Introduction */}

            <div className="hero-content">

                <h1>
                    Hi, I'm
                    <br />
                    Joshua <span>Toloza</span>
                </h1>

                <h2 className="hero-title">
                    Application & Integration Engineer
                </h2>

                <p className="hero-description">
                    I'm an engineer specializing in enterprise
                    application development, systems integration,
                    and workflow automation. I design and build
                    solutions that connect systems, streamline
                    operations, and solve complex business problems.
                </p>

                <div className="hero-buttons">

                    <a
                        href="#projects"
                        className="button-primary"
                    >
                        Explore My Work
                    </a>

                    <a
                        href="https://github.com/jdtoloza"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button-secondary"
                    >
                        GitHub
                    </a>

                </div>

            </div>

            {/* Engineering Expertise */}

            <div className="hero-expertise">

                {expertise.map((item, index) => {

                    const Icon = item.icon;

                    return (
                        <div
                            className="expertise-card"
                            key={item.title}
                            onPointerMove={handlePointerMove}
                            style={{
                                "--entrance-delay": `${index * 170}ms`,
                                "--spotlight-delay": `${1000 + index * 2500}ms`
                            } as CSSProperties}
                        >

                            <div className="expertise-icon">
                                <Icon
                                    size={24}
                                    aria-hidden="true"
                                />
                            </div>

                            <div className="expertise-info">

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                            </div>

                        </div>
                    );
                })}

            </div>

        </section>
    );
}

export default Hero;