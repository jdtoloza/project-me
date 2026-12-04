
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";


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
      <About />
      <Skills />
      <Projects />

      </>

      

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
