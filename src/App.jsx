
import './App.css'
import GraphVisual from './components/GraphVisual'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import PortfolioBuddy from './components/PortfolioBuddy'

import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faPython,
  faJava,
  faPhp,
  faGitAlt,
  faGithub,
  faLinkedinIn,
  faBootstrap,
  faFigma,
} from '@fortawesome/free-brands-svg-icons'

import {
  faDatabase,
  faCode,
  faLaptopCode,
  faServer,
  faNetworkWired,
  faObjectGroup,
  faLayerGroup,
  faMagnifyingGlass,
  faSort,
  faDiagramProject,
  faRoute,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons'


function App() {
  return (
    <main className="portfolio">

      {/* ================= NAVIGATION ================= */}

      <nav className="navbar">
        <div className="logo">
          MJ<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>


      {/* ================= HERO SECTION ================= */}

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="eyebrow">
            <span className="status-dot"></span>
            EXPLORING THE DIGITAL WORLD
          </span>

          <h1>
            Hello, I'm <br />
            <span className="highlight">Manasi.</span>
          </h1>

          <h2>
            BCA Student <span>|</span> Developer <span>|</span> Creative Thinker
          </h2>

          <p>
            I enjoy exploring technology, solving problems and
            building meaningful digital experiences through code.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              Explore Projects ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Let's Connect
            </a>

          </div>

        </div>

        <GraphVisual />

      </section>


      {/* ================= ABOUT SECTION ================= */}

      <section className="about" id="about">

        <div className="about-photo">
          <img
            src="/images/profile.png"
            alt="Manasi - About Me"
          />
        </div>

        <div className="about-content">

          <span className="about-label">
            01 / ABOUT ME
          </span>

          <h2>
            A little about <span>myself.</span>
          </h2>

          <h3>
            BCA Student | Aspiring Developer
          </h3>

          <p>
            I'm passionate about technology, web development and creative
            problem-solving. I enjoy exploring how things work, experimenting
            with code and turning ideas into practical digital experiences.
          </p>

          <p>
            Currently learning and building projects using JavaScript,
            React and Python while strengthening my programming fundamentals.
          </p>

          {/* TECHNOLOGY ICONS */}

          <div className="about-tech">

            <div className="tech-item">
              <FontAwesomeIcon icon={faHtml5} />
              <span>HTML5</span>
            </div>

            <div className="tech-item">
              <FontAwesomeIcon icon={faCss3Alt} />
              <span>CSS3</span>
            </div>

            <div className="tech-item">
              <FontAwesomeIcon icon={faJs} />
              <span>JavaScript</span>
            </div>

            <div className="tech-item">
              <FontAwesomeIcon icon={faReact} />
              <span>React</span>
            </div>

            <div className="tech-item">
              <FontAwesomeIcon icon={faPython} />
              <span>Python</span>
            </div>

            <div className="tech-item">
              <FontAwesomeIcon icon={faJava} />
              <span>Java</span>
            </div>

            <div className="tech-item">
              <FontAwesomeIcon icon={faDatabase} />
              <span>MySQL</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS SECTION ================= */}

      <section className="projects" id="projects">

        <div className="section-heading">
          <span className="section-label">02 / SELECTED WORK</span>
          <h2>Things I've <span>built.</span></h2>
        </div>

        <div className="featured-project">

          <div className="project-preview">

            <img
              src="/images/framento-preview.webp"
              alt="Framento Studios website homepage"
            />

            <span className="preview-label">
              PROJECT_01 / WEBSITE
            </span>

          </div>

          <div className="project-details">

            <span className="project-number">
              FEATURED PROJECT
            </span>

            <h3>Framento Studios</h3>

            <p className="project-category">
              A Web based Photo & Videography Studio Management System
            </p>

            <p className="project-description">
              Designed and developed a creative platform that brings photography,
              videography and visual editing services together. The website
              features a curated portfolio, service sections, booking interface
              and client interaction features, creating a central space for
              presenting creative work and connecting with clients.
            </p>

            <div className="project-technologies">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>PHP</span>
              <span>MySQL</span>
              <span>Bootstrap</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS SECTION ================= */}

      <section className="skills" id="skills">

        <div className="section-heading">

          <span className="section-label">
            03 / MY LEARNING SPACE
          </span>

          <h2>
            Currently learning <span>& exploring.</span>
          </h2>

          <p className="skills-intro">
            A growing collection of technologies, tools and concepts
            I'm discovering, practising and building with.
          </p>

        </div>


        <div className="skills-grid">

          {/* PROGRAMMING */}

          <div className="skill-card">

            <div className="skill-card-heading">
              <FontAwesomeIcon icon={faCode} />
              <span>01 / DEVELOPMENT</span>
            </div>

            <h3>Programming & Development</h3>

            <div className="skill-list">

              <span><FontAwesomeIcon icon={faCode} /> C</span>
              <span><FontAwesomeIcon icon={faCode} /> C++</span>
              <span><FontAwesomeIcon icon={faJava} /> Java</span>
              <span><FontAwesomeIcon icon={faPython} /> Python</span>
              <span><FontAwesomeIcon icon={faJs} /> JavaScript</span>
              <span><FontAwesomeIcon icon={faHtml5} /> HTML5</span>
              <span><FontAwesomeIcon icon={faCss3Alt} /> CSS3</span>
              <span><FontAwesomeIcon icon={faPhp} /> PHP</span>
              <span><FontAwesomeIcon icon={faReact} /> React</span>

            </div>

          </div>


          {/* TOOLS */}

          <div className="skill-card">

            <div className="skill-card-heading">
              <FontAwesomeIcon icon={faLaptopCode} />
              <span>02 / TOOLKIT</span>
            </div>

            <h3>Tools & Technologies</h3>

            <div className="skill-list">

              <span><FontAwesomeIcon icon={faCode} /> VS Code</span>
              <span><FontAwesomeIcon icon={faGitAlt} /> Git</span>
              <span><FontAwesomeIcon icon={faGithub} /> GitHub</span>
              <span><FontAwesomeIcon icon={faBootstrap} /> Bootstrap</span>
              <span><FontAwesomeIcon icon={faServer} /> XAMPP</span>
              <span><FontAwesomeIcon icon={faDatabase} /> MySQL Workbench</span>
              

            </div>

          </div>


          {/* CORE COMPUTER SCIENCE */}

          <div className="skill-card">

            <div className="skill-card-heading">
              <FontAwesomeIcon icon={faDatabase} />
              <span>03 / FUNDAMENTALS</span>
            </div>

            <h3>Core Computer Science</h3>

            <div className="skill-list">

              <span><FontAwesomeIcon icon={faObjectGroup} /> OOP</span>
              <span><FontAwesomeIcon icon={faDatabase} /> DBMS</span>
              <span><FontAwesomeIcon icon={faLaptopCode} /> Operating Systems</span>
              <span><FontAwesomeIcon icon={faNetworkWired} /> Computer Networks</span>
              <span><FontAwesomeIcon icon={faLayerGroup} /> Database Design</span>

            </div>

          </div>


          {/* DSA */}

          <div className="skill-card">

            <div className="skill-card-heading">
              <FontAwesomeIcon icon={faDiagramProject} />
              <span>04 / LOGIC & ALGORITHMS</span>
            </div>

            <h3>DSA & Problem Solving</h3>

            <div className="skill-list">

              <span><FontAwesomeIcon icon={faLayerGroup} /> Arrays</span>
              <span><FontAwesomeIcon icon={faCode} /> Strings</span>
              <span><FontAwesomeIcon icon={faLayerGroup} /> Linked Lists</span>
              <span><FontAwesomeIcon icon={faLayerGroup} /> Stacks & Queues</span>
              <span><FontAwesomeIcon icon={faMagnifyingGlass} /> Searching</span>
              <span><FontAwesomeIcon icon={faSort} /> Sorting</span>
              <span><FontAwesomeIcon icon={faDiagramProject} /> Trees & Graphs</span>
              <span><FontAwesomeIcon icon={faRoute} /> BFS & DFS and Dijkstra's Algorithm</span>
             

            </div>

          </div>

        </div>

      </section>

{/* ================= CONTACT SECTION ================= */}

<section className="contact" id="contact">

  <span className="section-label">04 / ESTABLISH CONNECTION</span>

  <div className="contact-panel">

    <div className="terminal-header">
      <div className="terminal-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <span>connection_terminal.exe</span>
      <span className="terminal-status">● ONLINE</span>
    </div>

    
<div className="contact-content">

  <span className="terminal-command">
    &gt; initiate_connection()
  </span>

  <h2>
    Let's create something <span>meaningful.</span>
  </h2>

  <p>
    I'm always interested in connecting, learning new things
    and exploring opportunities. Feel free to reach out!
  </p>

  <div className="contact-actions">

    <a
      href="https://mail.google.com/mail/?view=cm&fs=1&to=manasij666@gmail.com"
      target="_blank"
      rel="noreferrer"
    >
      <FontAwesomeIcon icon={faEnvelope} />
      Email ↗
    </a>

    <a
      href="https://github.com/mansi-740"
      target="_blank"
      rel="noreferrer"
    >
      <FontAwesomeIcon icon={faGithub} />
      GitHub ↗
    </a>

    <a
      href="https://www.linkedin.com/in/manasi-vikas-jadhav-7442ba303/"
      target="_blank"
      rel="noreferrer"
    >
      <FontAwesomeIcon icon={faLinkedinIn} />
      LinkedIn ↗
    </a>

  </div>

</div>


  </div>

</section>

    {/* ================= FOOTER ================= */}

<footer className="site-footer">

  <div className="footer-left">
    <span className="footer-logo">MJ<span>.</span></span>
    <p>Designed & built with curiosity.</p>
  </div>

  <div className="footer-center">
    <span>© 2026 Manasi.</span>
    <span>All rights reserved.</span>
  </div>

  <a href="#home" className="back-to-top">
    BACK TO TOP ↑
  </a>

</footer>
<PortfolioBuddy />
    </main>
  )
  
}

export default App


