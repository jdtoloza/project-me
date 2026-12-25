import {
    MapPin,
    GraduationCap,
    Globe
} from "lucide-react";

import "../styles/About.css";

const metrics = [
    {
        value: "$110K+",
        title: "Cost Savings",
        description: "Enterprise software costs avoided"
    },
    {
        value: "30K+",
        title: "Enterprise Scale",
        description: "Employees supported by automated integration"
    },
    {
        value: "1000+",
        title: "Assets Managed",
        description: "Centralized asset management with automated cross-platform data synchronization."
    },
    {
        value: "90%+",
        title: "Time Reduction",
        description: "Through automated identity provisioning"
    }
];

function About() {
    return (
        <section 
            id="about"
            className="section"
            aria-labelledby="about-title"
            data-scroll-reveal
            >

            {/* <p className="section-label">01 / ABOUT ME</p> */}

            <header className="about-header">
                <h2 id="about-title">About Me</h2>
            </header>

            <div className="about-content">

                {/* Professional Background */}

                <div className="about-description">

                    <p>
                        Since 2023, I've been designing and developing enterprise applications, integrating systems, and automating business processes that support global operations.
                    </p>

                    <p>
                        My work spans the entire development lifecycle — from gathering requirements and designing relational data models to developing user interfaces, implementing application logic, integrating APIs, and maintaining solutions in production. I work directly with stakeholders and end users, translating operational needs into practical technical solutions.
                    </p>

                    <p>
                        I enjoy understanding how systems work and interact, exploring the full potential of technology, and engineering solutions that simplify complex processes and improve the user experience.
                    </p>

                    <div className="about-details">

                        <div className="about-detail">
                            <MapPin size={20} />
                            <span>Bay Area · Silicon Valley</span>
                        </div>

                        <div className="about-detail">
                            <GraduationCap size={20} />
                            <span>
                                B.S. Computer Science
                                <br />
                                Oregon State University
                            </span>
                        </div>

                    </div>

                </div>

                {/* Engineering Impact */}

                <div className="about-impact">

                    <p className="section-label">
                        ENGINEERING IMPACT
                    </p>

                    <div className="about-impact-grid">

                        {metrics.map((metric) => (
                            <div
                                className="about-impact-card"
                                key={metric.title}
                            >
                                <span className="about-impact-value">
                                    {metric.value}
                                </span>

                                <h3>{metric.title}</h3>

                                <p>{metric.description}</p>
                            </div>
                        ))}

                    </div>

                    <div className="impact-reach">
                        <Globe size={20} />
                        <span>
                            Solutions supporting 17 enterprise sites.
                        </span>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default About;