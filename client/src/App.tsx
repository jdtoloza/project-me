
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";


const projects = [
  {
    number: '01',
    title: 'Badge Issuance & Return System',
    description:
      'Developed a custom application integrating HID badge scanning with employee validation and REST API operations. Reduced a five-minute workflow to under 30 seconds.',
    technologies: ['JavaScript', 'REST APIs', 'MVC', 'Quickbase'],
  },
  {
    number: '02',
    title: 'Travel Information & Itinerary App',
    description:
      'Collaborated on an LLM-powered travel application featuring an interactive React frontend, Python Flask backend, and map-based travel planning.',
    technologies: ['React', 'Python', 'Flask', 'Leaflet'],
  },
  {
    number: '03',
    title: 'Restricted Access Approval System',
    description:
      'Designed an enterprise application for managing restricted-area access requests, approval workflows, and automated notifications.',
    technologies: ['JavaScript', 'Quickbase', 'Slack API', 'Automation'],
  },
]

function App() {
  return (
    
    <main>
      <>
      <Navbar/>
      <Hero />
      </>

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

      <section id="skills" className="section">
        <p className="section-label">02 / TECHNICAL SKILLS</p>
        <h2>My technical toolkit.</h2>

        <div className="skills-grid">
          <div className="skill-group">
            <h3>Languages</h3>
            <p>JavaScript &middot; Typescript &middot; Python &middot; Java &middot; SQL &middot; HTML &middot; CSS</p>
          </div>

          <div className="skill-group">
            <h3>Frameworks</h3>
            <p>React &middot; Flask &middot; Node.js &middot; Express &middot; Bootstrap</p>
          </div>

          <div className="skill-group">
            <h3>Development</h3>
            <p>REST APIs &middot; MVC &middot; Git &middot; Postman &middot; JSON &middot; XML</p>
          </div>

          <div className="skill-group">
            <h3>Platforms & Tools</h3>
            <p>Quickbase &middot; Workato &middot; GitHub &middot; VS Code</p>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-label">03 / SELECTED WORK</p>
        <h2>Things I've built.</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <p className="section-label">04 / EXPERIENCE & EDUCATION</p>
        <h2>My background.</h2>

        <div className="timeline-item">
          <div>
            <h3>Systems Specialist | Application Development</h3>
            <p>GardaWorld · Intuit</p>
            <span>March 2023 — Present</span>
          </div>
          <p>
            Developing enterprise applications, API integrations,
            automated workflows, and internal software solutions.
          </p>
        </div>

        <div className="timeline-item">
          <div>
            <h3>B.S. Computer Science</h3>
            <p>Oregon State University</p>
            <span>March 2026</span>
          </div>
          <p>
            Computer science education with a focus on software
            development and engineering fundamentals.
          </p>
        </div>

        <div className="timeline-item">
          <div>
            <h3>B.S. Kinesiology</h3>
            <p>San Jose State University</p>
            <span>December 2016</span>
          </div>
          <p>Undergraduate degree in Kinesiology.</p>
        </div>
      </section>

      <footer id="contact">
        <p className="section-label">05 / GET IN TOUCH</p>
        <h2>Have a project in mind?</h2>
        <p>
          I'm always interested in connecting with developers,
          exploring opportunities, and solving interesting problems.
        </p>

        <a
          href="mailto:Josh.Toloza@gmail.com"
          className="button-primary"
        >
          Get In Touch ↗
        </a>

        <div className="footer-bottom">
          <span>© 2026 Josh Toloza</span>
          <a href="https://github.com/jdtoloza">
            GitHub ↗
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
