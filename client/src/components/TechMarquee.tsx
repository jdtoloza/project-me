import "../styles/TechMarquee.css";

const technologies = [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Express.js",
    "Python",
    "Flask",
    "SQL",
    "REST APIs",
    "Docker",
    "Quickbase",
    "Workato",
    "Git",
    "Webhooks",
    "LLMs",
    "MCP"
];

export default function TechMarquee() {
    return (
        <div className="marquee">
            <div className="marquee-track">
                {[0, 1].map((copy) => (
                    <div
                        className="marquee-group"
                        key={copy}
                        aria-hidden={copy === 1}
                    >
                        {technologies.map((tech) => (
                            <span key={tech}>
                                {tech}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}