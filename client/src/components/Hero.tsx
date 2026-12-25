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

function Hero() {
    return (
        <section className="hero">

            {/* Hero Introduction */}

            <div className="hero-content">

                <p className="eyebrow">
                    <span className="status-dot"></span>
                    Software Engineer
                </p>

                <h1>
                    Building software.
                    <br />
                    Solving <span>problems.</span>
                </h1>

                <p className="hero-description">
                    I'm Joshua Toloza, a developer specializing
                    in enterprise applications, systems integration,
                    and end-to-end engineering solutions.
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
                        rel="noreferrer"
                        className="button-secondary"
                    >
                        GitHub
                    </a>

                </div>

            </div>

            {/* Engineering Expertise */}

            <div className="hero-expertise">

                {expertise.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            className="expertise-card"
                            key={item.title}
                        >

                            <div className="expertise-icon">
                                <Icon size={24} />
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