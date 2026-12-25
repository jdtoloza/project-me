
import type { ReactNode } from "react";
import "../styles/Projects.css";

interface Contribution {
    title: string;
    description: string;
}

interface Project {
    number: string;
    title: string;
    category: string;
    icon: string;
    description: string;
    overview: string;
    metric: string;
    metricLabel: string;
    impact: string;
    contributions: Contribution[];
    technologies: string[];
}

const projects: Project[] = [
    {
        number: "01",
        title: "HID Badge Issuance & Return System",
        category: "Application Engineering",
        icon: "badge",

        description:
            "Enterprise badge management application built on a relational data architecture, integrating HID hardware with automated credential processing and inventory synchronization.",

        overview:
            "Architected and developed a custom enterprise badge management application within Quickbase Code Pages using modular MVC architecture. Consolidated a fragmented, multi-page manual process into a single scan-driven workflow.",

        metric: "90% reduction in badge processing time",
        metricLabel: "5 minutes → 30 seconds",

        impact:
            "Reduced individual badge issuance from approximately five minutes to under 30 seconds, improving processing capacity and minimizing wait times.",

        contributions: [
            {
                title: "Application Architecture",
                description:
                    "Designed and implemented a modular MVC architecture within Quickbase Code Pages."
            },
            {
                title: "Data Access Layer",
                description:
                    "Developed a dedicated Model layer using Fetch API requests to interact with Quickbase tables."
            },
            {
                title: "Frontend Development",
                description:
                    "Implemented a modular View layer responsible for dynamic UI rendering, reusable interface components, and visual feedback."
            },
            {
                title: "Application Logic",
                description:
                    "Implemented the Controller layer to coordinate events, validation, and data operations."
            },
            {
                title: "Hardware Integration",
                description:
                    "Integrated a programmable HID badge reader, translating physical credential scans into digital identifiers that trigger downstream application events."
            },
            {
                title: "Process Automation",
                description:
                    "Orchestrated API-driven updates across multiple relational tables, automating cross-record validation and inventory management."
            }
        ],

        technologies: [
            "JavaScript",
            "REST APIs",
            "Quickbase",
            "HID Hardware",
            "Workato",
            "Bootstrap"
        ]
    },

    {
        number: "02",
        title: "Restricted Access Management & Approval System",
        category: "Systems Integration & Automation",
        icon: "shield",

        description:
            "Enterprise access management system integrating Quickbase, Slack, Outlook, and badge issuance workflows to automate approval routing and maintain record-level traceability.",

        overview:
            "Designed and implemented an enterprise access management system that centralizes restricted-area access requests, automates approval workflows, and integrates approved requests with the badge issuance platform.",

        metric: "2 - 5 Days → Within 24 hrs",
        metricLabel: "Access approval turnaround",

        impact:
            "Reduced approval turnaround from multiple days to within 24 hours while centralizing request tracking and improving audit traceability.",

        contributions: [
            {
                title: "Relational Data Architecture",
                description:
                    "Designed a relational data model connecting restricted areas, designated area managers, employee access requests, and vendor access requests."
            },
            {
                title: "Event-Driven Automation",
                description:
                    "Implemented record-triggered automation that initiates approval workflows when new requests are submitted."
            },
            {
                title: "Cross-Platform Integration",
                description:
                    "Integrated Quickbase, Slack, and email to orchestrate enterprise access approval workflows."
            },
            {
                title: "Interactive Approval Workflows",
                description:
                    "Enabled designated recipients to approve or decline access requests directly through Slack and email notifications."
            },
            {
                title: "Application Interoperability",
                description:
                    "Established record-level integration with the badge issuance platform using unique access request identifiers."
            },
            {
                title: "Audit Traceability",
                description:
                    "Established relational links between access requests and badge issuance records to support historical traceability and auditing."
            }
        ],

        technologies: [
            "Quickbase",
            "Slack",
            "REST APIs",
            "Relational Data Modeling",
            "Workato",
            "Javascript"
        ]
    },

    {
        number: "03",
        title: "AI-Powered Executive Operations Dashboard",
        category: "AI Integration & Data Automation",
        icon: "dashboard",

        description:
            "AI-assisted reporting workflow that aggregates operational communications and generates interactive executive dashboards.",

        overview:
            "Designed and developed an AI-powered reporting solution that aggregates unstructured operational data from enterprise communication channels, leverages large language models to extract insights, and generates interactive dashboards.",

        metric: "1 Week → 20 Minutes",
        metricLabel: "Operational reporting turnaround",

        impact:
            "Transformed a fragmented, week-long reporting process involving multiple personnel into a centralized AI-assisted workflow capable of generating interactive dashboards in approximately 20 minutes.",

        contributions: [
            {
                title: "LLM Integration",
                description:
                    "Integrated the Claude API into an operational reporting workflow to analyze enterprise communications."
            },
            {
                title: "Enterprise Data Ingestion",
                description:
                    "Retrieved operational information from designated Slack channels containing relevant operational updates."
            },
            {
                title: "Unstructured Data Processing",
                description:
                    "Leveraged large language models to transform unstructured communications into organized reporting information."
            },
            {
                title: "Prompt Engineering",
                description:
                    "Developed AI instructions to guide interpretation, categorization, summarization, and presentation."
            },
            {
                title: "Dashboard Generation",
                description:
                    "Implemented an AI-assisted workflow that generates interactive HTML dashboards."
            },
            {
                title: "Reporting Automation",
                description:
                    "Consolidated fragmented reporting processes into a centralized workflow, reducing manual data collection and preparation."
            }
        ],

        technologies: [
            "LLM",
            "REST APIs",
            "Quickbase",
            "Workato",
            "Javascript"
        ]
    },

    {
        number: "04",
        title: "Enterprise Asset Synchronization",
        category: "Data Integration & Architecture",
        icon: "database",

        description:
            "Centralized asset data architecture with automated cross-platform synchronization, standardized records, and reduced manual data entry.",

        overview:
            "Consolidated asset records from three disparate data sources into a centralized relational database and developed automated synchronization workflows across enterprise platforms.",

        metric: "1,000+",
        metricLabel: "Asset records centralized",

        impact:
            "Reduced duplicate data entry and manual cross-platform updates while improving asset data consistency across enterprise systems.",

        contributions: [
            {
                title: "Relational Data Architecture",
                description:
                    "Designed a centralized master asset database connecting previously fragmented data sources."
            },
            {
                title: "API Integration",
                description:
                    "Developed REST API integrations supporting automated cross-platform data synchronization."
            },
            {
                title: "Workflow Automation",
                description:
                    "Implemented scheduled synchronization workflows using Workato."
            },
            {
                title: "Data Standardization",
                description:
                    "Standardized asset records and identifiers used across enterprise platforms."
            }
        ],

        technologies: [
            "Quickbase",
            "Workato",
            "REST APIs",
            "Relational Data Modeling",
            "Javascript"
        ]
    },

    {
        number: "05",
        title: "Employee Provisioning Integration",
        category: "Enterprise Automation",
        icon: "users",

        description:
            "Automated employee location assignments using centralized employee records, enterprise APIs, and dynamic site-code mapping.",

        overview:
            "Developed an enterprise provisioning integration that dynamically assigns employees to their respective locations within a visitor management platform.",

        metric: "30,000+",
        metricLabel: "Employees supported",

        impact:
            "Automated location-based employee account assignments at enterprise scale.",

        contributions: [
            {
                title: "Data Mapping",
                description:
                    "Mapped centralized employee site codes to corresponding enterprise platform locations."
            },
            {
                title: "API Integration",
                description:
                    "Integrated enterprise platforms using REST APIs and centralized employee records."
            },
            {
                title: "Workflow Automation",
                description:
                    "Developed automated Workato workflows to manage employee location assignments."
            }
        ],

        technologies: [
            "Quickbase",
            "Workato",
            "REST APIs",
            "Workday",
            "Service Now",
            "Javascript"
        ]
    },

    {
        number: "06",
        title: "AI Travel & Itinerary Planner",
        category: "Full-Stack Team Project",
        icon: "map",

        description:
            "Full-stack travel planning application combining interactive maps, user preferences, geolocation, and AI-generated itinerary recommendations.",

        overview:
            "Collaborated on a full-stack travel planning application that generates personalized itineraries based on user-selected destinations, dates, interests, and activity preferences.",

        metric: "React + Flask",
        metricLabel: "Full-stack application",

        impact:
            "Delivered an interactive travel planning experience connecting a React frontend to location services and AI-assisted itinerary generation.",

        contributions: [
            {
                title: "Frontend Development",
                description:
                    "Led frontend and UX development using React and reusable interface components."
            },
            {
                title: "Interactive Mapping",
                description:
                    "Implemented interactive geographic selection using Leaflet and location services."
            },
            {
                title: "API Integration",
                description:
                    "Connected frontend components to Flask endpoints for itinerary generation and reverse geocoding."
            },
            {
                title: "Deployment",
                description:
                    "Collaborated on containerized deployment and cross-origin application integration."
            }
        ],

        technologies: [
            "React",
            "Flask",
            "Leaflet",
            "Vertex AI",
            "Docker",
            "Python",
            "Javascript",
            "Express.JS",
            "LLM",
            "Git",
            "Bootstrap",
            "Tailwind"
        ]
    }
];

// PROJECT ICONS

function ProjectIcon({ name }: { name: string }) {

    const icons: Record<string, ReactNode> = {
        badge: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 10h18M7 15h4" />
            </>
        ),

        shield: (
            <>
                <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12Z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),

        dashboard: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 9v12" />
            </>
        ),

        database: (
            <>
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
            </>
        ),

        users: (
            <>
                <circle cx="9" cy="8" r="3" />
                <path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2" />
                <path d="M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" />
            </>
        ),

        map: (
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15" />
        )
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            {icons[name]}
        </svg>
    );
}


// REUSABLE PROJECT CARD

function ProjectCard({ project }: { project: Project }) {
    return (
        <article
            className="selected-work-project-card"
            aria-labelledby={`project-title-${project.number}`}
        >
            <div className="selected-work-project-overview">

                {/* Project Icon */}

                <div className="selected-work-project-icon">
                    <ProjectIcon name={project.icon} />
                </div>

                {/* Main Project Information */}

                <div className="selected-work-project-main">

                    <h3 id={`project-title-${project.number}`}>
                        {project.title}
                    </h3>

                    <p className="selected-work-project-description">
                        {project.description}
                    </p>

                    {/* Technology Tags */}

                    <ul className="selected-work-project-tags">
                        {project.technologies.map((technology) => (
                            <li key={technology}>
                                {technology}
                            </li>
                        ))}
                    </ul>

                    {/* Engineering Impact */}

                    <div className="selected-work-project-metric">

                        <strong className="selected-work-metric-value">
                            {project.metric}
                        </strong>

                        <span className="selected-work-metric-label">
                            {project.metricLabel}
                        </span>

                    </div>

                </div>

            </div>

            {/* Expandable Case Study */}

            <details className="selected-work-project-case-study">

                <summary>View Details</summary>

                <div className="selected-work-project-case-content">

                    <div>
                        <h4>Project Overview</h4>
                        <p>{project.overview}</p>
                    </div>

                    <div>
                        <h4>Engineering Contributions</h4>

                        <div className="selected-work-contributions-grid">

                            {project.contributions.map((contribution) => (
                                <div
                                    className="selected-work-contribution-item"
                                    key={contribution.title}
                                >
                                    <h5>{contribution.title}</h5>
                                    <p>{contribution.description}</p>
                                </div>
                            ))}

                        </div>
                    </div>

                    <div>
                        <h4>Engineering Impact</h4>
                        <p>{project.impact}</p>
                    </div>

                </div>

            </details>

        </article>
    );
}


// PROJECTS SECTION

export default function Projects() {
    return (
        <section
            id="projects"
            className="section projects-section"
            aria-labelledby="projects-title"
        >

            <header className="selected-work-projects-heading">

                <p className="section-label">
                    Projects
                </p>

                <h2 id="projects-title">
                </h2>

            </header>

            <div className="selected-work-projects-grid">

                {projects.map((project) => (
                    <ProjectCard
                        key={project.number}
                        project={project}
                    />
                ))}

            </div>

        </section>
    );
}
