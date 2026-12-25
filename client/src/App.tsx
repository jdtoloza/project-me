
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import TechMarquee from "./components/TechMarquee";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import useScrollReveal from "./hooks/useScrollReveal";
import "./styles/ScrollReveal.css";


function App() {

  useScrollReveal();

  
  return (
    
    <main>
      <>
      <Navbar/>
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      
      </>

      

      {/* <section id="experience" className="section">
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
      </section> */}

      {/* <footer id="contact">
        <p className="section-label">GET IN TOUCH</p>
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
      </footer> */}
    </main>
  )
}

export default App
