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
        <section id="about" className="section">

            <p className="section-label">01 / ABOUT ME</p>

            <h2>A little about me.</h2>

            <div className="about-content">

                {/* Professional Background */}

                <div className="about-description">

                    <p>
                        I'm a software developer with professional experience architecting and delivering enterprise applications, integrating complex systems, and automating business processes.
                    </p>

                    <p>
                        My experience spans the entire software development lifecycle — from translating business requirements into technical solutions and designing relational data models to developing user interfaces, integrating APIs, and deploying solutions in enterprise environments.
                    </p>

                    <p>
                        I'm particularly interested in understanding how systems work, improving how they interact, and engineering practical, maintainable solutions that reduce complexity and deliver meaningful results.
                    </p>

                    <div className="about-details">

                        <div className="about-detail">
                            <MapPin size={20} />
                            <span>San Francisco Bay Area</span>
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