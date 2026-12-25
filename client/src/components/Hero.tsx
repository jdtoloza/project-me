function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <p className="eyebrow">
                    <span className="status-dot">
                    </span>
                    Software Engineer
                </p>

                <h1>
                    Building software.
                    <br />
                    Solving <span>problems.</span>
                </h1>

                <p className="hero-description">
                    I'm Josh Toloza, a software developer with a background in enterprise application development, systems integration, and full-stack engineering. 
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="button-primary">
                        Explore My Work <span></span>
                    </a>
                    <a 
                        href="https://github.com/jdtoloza"
                        target="_blank"
                        rel="noreferrer"
                        className="button-secondary"
                    >
                        Github
                    </a>
                </div>
            </div>
            <div className="hero-card">
                <p className="card-label">CURRENTLY FOCSED ON</p>
                <h3>Full-Stack Development</h3>
                <div className="card-divider"></div>
                <div className="focus-item">
                    <span>01</span> Application Development
                </div>
                <div className="focus-item">
                    <span>02</span> API & Systems Integration
                </div>
                <div className="focus-item">
                    <span>03</span> Software Architecture
                </div>
                <div className="focus-item">
                    <span>04</span> Workflow Automation
                </div>
            </div>
        </section>
    )
}

export default Hero;