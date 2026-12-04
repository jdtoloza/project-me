
import "../styles/Projects.css";

// Types
interface Contribution {
  title: string;
  description: string;
}

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  contributions: Contribution[];
  metric: string;
  metricLabel: string;
  impact: string;
  technologies: string[];
}

// Project Data
const projects: Project[] = [
  {
    number: "01",
    title: "HID Badge Issuance & Return System",
    category: "Application Engineering",

    description:
      "Architected and developed a custom enterprise badge management application within Quickbase Code Pages using modular MVC architecture. The application transforms a fragmented, multi-page manual process into a single scan-driven workflow, automating badge inventory updates, vendor record management, issuance logging, and cross-record validation through REST API integrations.",

    metric: "90%+",
    metricLabel: "Reduction in badge processing time",
    impact: "Accelerated vendor check-in by reducing individual badge issuance from approximately five minutes to under 30 seconds, significantly improving processing capacity during high-volume arrivals and minimizing wait times.",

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
          "Designed and implemented a modular View layer responsible for dynamic UI rendering, reusable interface components, and visual feedback, maintaining separation between presentation and application logic."
      },
      {
        title: "Application Logic",
        description:
          "Implemented the Controller layer to coordinate events, validation, and data operations."
      },
      {
        title: "Hardware Integration",
        description:
          "Integrated a programmable HID badge reader with the application, translating physical credential scans into digital identifiers that automatically trigger application events and downstream processing."
      },
      {
        title: "Process Automation",
        description:
          "Implemented application logic to orchestrate API-driven updates across multiple relational tables, automate cross-record validation, and maintain data consistency throughout the badge issuance lifecycle. Consolidated multiple manual operations into a single scan-triggered workflow."
      }
    ],

    technologies: [
      "JavaScript",
      "Quickbase Code Pages",
      "Fetch API",
      "MVC",
      "REST APIs",
      "HTML/CSS",
      "HID Integration"
    ]
  }, {
  number: "02",
  title: "Restricted Access Management & Approval System",
  category: "Systems Integration & Automation",

  description:
    "Designed and implemented an enterprise access management system that centralizes restricted-area access requests, automates approval workflows through Slack and email, and integrates approved requests with the badge issuance platform to maintain access records and audit traceability.",

  metric: "3 Platforms",
  metricLabel: "Connected approval ecosystem",

  impact:
    "Eliminated the need to navigate between platforms to submit approval decisions, centralized access request tracking, and streamlined vendor badge issuance through interconnected application workflows.",

  contributions: [
    {
      title: "Relational Data Architecture",
      description:
        "Designed a relational data model connecting restricted areas, designated area managers, employee access requests, and vendor access requests to establish a centralized access management system."
    },
    {
      title: "Event-Driven Automation",
      description:
        "Implemented record-triggered automation that initiates approval workflows and distributes notifications when new access requests are submitted."
    },
    {
      title: "Cross-Platform Integration",
      description:
        "Integrated Quickbase, Slack, and email to orchestrate access approval workflows across enterprise communication platforms."
    },
    {
      title: "Interactive Approval Workflows",
      description:
        "Implemented interactive approval mechanisms that enable designated recipients to approve or decline access requests directly through Slack messages and email notifications."
    },
    {
      title: "Application Interoperability",
      description:
        "Established record-level integration with the badge issuance platform, using unique access request identifiers to retrieve associated records and automate issuance logging."
    },
    {
      title: "Audit Traceability",
      description:
        "Established relational links between access requests and badge issuance records to support centralized auditing, historical traceability, and operational accountability."
    }
  ],

  technologies: [
    "Quickbase",
    "Slack",
    "Email Integration",
    "Relational Data Modeling",
    "Workflow Automation",
    "Event-Driven Architecture",
    "Application Integration"
  ]
}
];

// Projects Component
function Projects() {
  return (
    <section id="projects" className="section">
      <p className="section-label">03 / SELECTED WORK</p>
      <h2>Things I've built.</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            {/* Project Header */}
            <div className="project-header">
              <span className="project-number">
                {project.number} / {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>
            </div>

            {/* Project Impact */}
            <div className="project-impact">
              <div className="project-metric">
                <span className="metric-value">
                  {project.metric}
                </span>

                <span className="metric-label">
                  {project.metricLabel}
                </span>
              </div>

              <p className="impact-description">
                {project.impact}
              </p>
            </div>

            {/* Engineering Contributions */}
            <div className="project-contributions">
              <h4>Engineering Contributions</h4>

              <div className="contributions-grid">
                {project.contributions.map((contribution) => (
                  <div
                    className="contribution-item"
                    key={contribution.title}
                  >
                    <h5>{contribution.title}</h5>
                    <p>{contribution.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
