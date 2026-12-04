import "../styles/About.css";

function About() {
    return (
        <section id="about" className="section">
        <p className="section-label">01 / ABOUT ME</p>
        <h2>A little about me.</h2>

        <div className="about-content">
          <p>
            I'm a software developer with professional experience
            building enterprise applications, automating business
            processes, and integrating complex systems.
          </p>

          <p>
            My background combines hands-on application development
            with a Bachelor of Science in Computer Science from
            Oregon State University. I enjoy understanding how
            systems work, solving technical problems, and building
            practical software that makes people's lives easier.
          </p>
        </div>
      </section>
    );
};

export default About