
import "../styles/Experience.css";

type ExperienceEntry = {
    id: string;
    organization: string;
    title: string;
    focus?: string;
    period: string;
    location: string;
    overview: string;
    responsibilities: string[];
    technologies?: string[];
};

const experience: ExperienceEntry[] = [
    {
        id: "systems-specialist",
        organization: "GardaWorld · Intuit Account",
        title: "Systems Specialist",
        focus: "Application Development & Integration Engineering",
        period: "Mar 2023 – Present",
        location: "Mountain View, CA",

        overview:
            "I support Intuit’s Global Security & Safety team, developing and maintaining enterprise applications and integrations within the physical security and intelligence domain. My work spans application development, systems administration, workflow automation, and technical support across mass notification, incident management, visitor management, and physical access control systems.",

        responsibilities: [
            "Design, develop, and maintain enterprise web applications using JavaScript, HTML, CSS, Quickbase, and REST APIs, translating operational requirements into modular application logic, data workflows, and user interfaces.",

            "Develop and maintain API-driven integrations across enterprise platforms using Workato, JavaScript, and webhooks, including JSON/XML transformations, field mappings, conditional routing, and automated record synchronization.",

            "Design and maintain relational data models, application schemas, forms, and reports that connect employee, asset, site, and operational records while supporting data integrity and audit traceability.",

            "Automate business workflows involving approval routing, identity provisioning, role-based access assignments, notifications, and multi-record operations across enterprise systems.",

            "Administer and support enterprise security and intelligence platforms, including system configuration, account and permission management, application troubleshooting, and integration issue resolution.",

            "Collaborate with operational stakeholders and technology vendors to gather requirements, evaluate technical constraints, define integration workflows, and coordinate the implementation of new systems and application enhancements.",

            "Build operational dashboards, automated reports, and AI-assisted reporting workflows that consolidate data from enterprise applications and communication platforms.",
        ],

        technologies: [
            "JavaScript",
            "TypeScript",
            "Python",
            "SQL",
            "HTML / SCSS",
            "REST APIs",
            "Quickbase",
            "Workato",
            "Webhooks",
            "JSON/XML",
            "Relational Data Modeling",
            "LLM / AI Integration",
            "MCP Tools",
            "Service Now"
        ],
    },
    // {
    //     id: "physical-education-teacher",
    //     organization: "Jefferson Union High School District",
    //     title: "Physical Education Teacher",
    //     period: "Jun 2019 – Aug 2021",
    //     location: "Daly City, CA",

    //     overview:
    //         "Developed and delivered standards-aligned physical education instruction in a public high school environment.",

    //     responsibilities: [
    //         "Planned curriculum, instructional activities, and assessments aligned with academic standards and student learning objectives.",

    //         "Adapted instruction and learning materials to diverse student needs, including remote instruction during the COVID-19 pandemic.",

    //         "Evaluated student progress, communicated expectations clearly, and managed classroom activities and daily operations.",
    //     ],
    // },
];

export default function Experience() {
    return (
        <section
            className="experience-section"
            id="experience"
            aria-labelledby="experience-heading"
            data-scroll-reveal
        >
            <header className="experience-header">
                <h2 id="experience-heading">
                    Experience
                </h2>
            </header>

            <div className="experience-list">
                {experience.map((entry) => (
                    <article
                        className="experience-card"
                        key={entry.id}
                        aria-labelledby={`experience-${entry.id}`}
                    >
                        <header className="experience-card-header">
                            <div className="experience-identity">
                                <h3 id={`experience-${entry.id}`}>
                                    {entry.organization}
                                </h3>

                                <p className="experience-role">
                                    {entry.title}
                                </p>

                                {entry.focus && (
                                    <p className="experience-focus">
                                        {entry.focus}
                                    </p>
                                )}
                            </div>

                            <div className="experience-meta">
                                <span className="experience-period">
                                    {entry.period}
                                </span>

                                <span className="experience-location">
                                    {entry.location}
                                </span>
                            </div>
                        </header>

                        <p className="experience-overview">
                            {entry.overview}
                        </p>

                        <ul className="experience-responsibilities">
                            {entry.responsibilities.map(
                                (responsibility) => (
                                    <li key={responsibility}>
                                        {responsibility}
                                    </li>
                                )
                            )}
                        </ul>

                        {entry.technologies && (
                            <ul
                                className="experience-technologies"
                                aria-label="Technologies used in this role"
                            >
                                {entry.technologies.map(
                                    (technology) => (
                                        <li key={technology}>
                                            {technology}
                                        </li>
                                    )
                                )}
                            </ul>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
