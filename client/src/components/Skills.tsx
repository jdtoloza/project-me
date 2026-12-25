import "../styles/Skills.css";

const skills: string[] = [

    // Programming Languages
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "PHP",
    "SQL",
    "HTML / CSS",

    // Application Development
    "React",
    "Node.js",
    "Express.js",
    "Flask",
    "Bootstrap",
    "Tailwind",
    "SASS / SCSS",

    // Integration & Automation
    "REST APIs",
    "Webhooks",
    "JSON / XML",
    "Data Transformation",
    "Workato",
    "Quickbase",
    "Automation",

    // Systems Administration
    "Identity & Access Management",
    "System Administration",
    "System Migration",
    "Hardware Integration",

    // Software Engineering
    "MVC Architecture",
    "Microservices",
    "Relational Data Modeling",
    "Object Oriented Programming",
    "System Architecture",

    // Development Tools
    "Git / GitHub",
    "Postman",
    "Docker",
    "Vite",

    // AI Integration
    "LLM / AI Integration",
    "MCP Tools",

    //Other Skills
    "Figma",
    "Bash",
    "PowerShell",
    "Linux"
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="section skills-section"
            aria-labelledby="skills-title"
            data-scroll-reveal
        >

            <header className="skills-header">
                <h2 id="skills-title">
                    Technical Skills
                </h2>
            </header>

            <div className="skills-content">

                <ul className="skills-list">

                    {skills.map((skill) => (
                        <li
                            className="skill-tag"
                            key={skill}
                        >
                            {skill}
                        </li>
                    ))}

                </ul>

            </div>

        </section>
    );
}