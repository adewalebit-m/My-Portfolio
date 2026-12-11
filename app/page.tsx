const projects = [
  {
    number: "01",
    title: "3-Link Robotic Arm Simulation",
    category: "ROBOTICS · PYTHON · SIMULATION",
    description:
      "A planar robotic arm simulation exploring forward and inverse kinematics, target positioning and movement on a 2D plane.",
    image: "/images/Robot_arm.jpg",
    imageAlt: "Placeholder for the 3-link robotic arm simulation",
    tools: ["Python", "Inverse kinematics", "Matplotlib"],
    status: "Project"
  },
  {
    number: "02",
    title: "V6 Engine Modelling",
    category: "MECHANICAL DESIGN · CAD",
    description:
      "CAD modelling of a V6 engine assembly on Solidworks, including components such as the crankshaft, piston assembly, valve train and engine block.",
    image: "/images/v6.jpg",
    imageAlt: "Placeholder for the V6 engine CAD model",
    tools: ["SolidWorks", "CAD"],
    status: "Project"
  },
  {
    number: "03",
    title: "Obstacle Avoidance Robot",
    category: "ROBOTICS · EMBEDDED SYSTEMS",
    description:
      "An Arduino-based mobile robot designed to detect obstacles and adjust its movement using an ultrasonic sensor.",
    image: "/images/robot.jpg",
    imageAlt: "Placeholder for the obstacle avoidance robot",
    tools: ["Arduino Uno", "C++", "Ultrasonic sensing"],
    status: "Project"
  },
  {
    number: "04",
    title: "HydroSweep",
    category: "ENGINEERING DESIGN · SUSTAINABILITY",
    description:
      "A concept developed to address plastic waste in drainage systems and contribute to reducing drainage blockage and flooding challenges.",
    image: "/images/hydrosweep.jpg",
    imageAlt: "Placeholder for the HydroSweep project",
    tools: ["Concept development", "Mechanical design", "Teamwork"],
    status: "2nd place · Mech Week Design Competition 2026"
  }
];

const skills = [
  {
    title: "Mechanical Design",
    items: "SolidWorks · Fusion 360 · 3D Modelling · Engineering Drawing"
  },
  {
    title: "Robotics & Automation",
    items: "Arduino · Robotics · Sensors · Mechanism design"
  },
  {
    title: "Programming & Simulation",
    items: "Python · C++ · Kinematics · Engineering simulation"
  },
  {
    title: "Manufacturing",
    items: "Fusion 360 CAM · CAD/CAM fundamentals"
  }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Go to homepage">
          ADEWALE EBITIGHA<span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-contact">Contact</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow">MECHANICAL ENGINEERING · ROBOTICS · DESIGN</p>
          <h1>Building ideas into <span>engineering solutions.</span></h1>
          <p className="hero-intro">
            I&apos;m Adewale Ebitigha, a Mechanical Engineering student interested
            in robotics, mechanical design and automation. I enjoy exploring
            how engineering principles can be used to design practical solutions.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">Explore my projects <span>↗</span></a>
            <a className="text-link" href="#contact">Get in touch</a>
          </div>
          <div className="hero-meta">
            <span>Based in Nigeria</span>
            <span className="meta-dot" />
            <span>Open to engineering opportunities</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-label">ENGINEERING / PORTFOLIO 2026</div>
          <div className="hero-visual-art">
            
            <div className="hero-visual-art">
  <img
    src="/images/Professional_pic.jpg"
    alt="My robotic arm project"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }}
  />
</div>

</div>
          <p className="visual-note">Curiosity, design thinking and practical engineering.</p>
        </div>
      </section>

      <section className="quick-facts">
        <div className="section-wrap facts-grid">
          <div><strong>01</strong><span>Mechanical design</span></div>
          <div><strong>02</strong><span>Robotics & automation</span></div>
          <div><strong>03</strong><span>Programming & simulation</span></div>
          <div><strong>04</strong><span>Engineering problem-solving</span></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT</p>
          <h2>Engineering with a practical mindset.</h2>
        </div>
        <div className="about-grid">
          <div className="about-main">
            <p>
              I am a Mechanical Engineering student at Covenant University with
              a growing interest in the intersection of mechanical systems,
              robotics and intelligent technology.
            </p>
            <p>
              My work so far has involved CAD modelling, robotics projects,
              programming and engineering design challenges. I am developing
              the skills to move from an idea to a model, simulation or working
              prototype.
            </p>
            <p className="placeholder-note">
              
            </p>
          </div>
          <aside className="about-aside">
            <span className="aside-label">CURRENT FOCUS</span>
            <h3>Mechanical design<br />Robotics<br />Automation</h3>
            <div className="aside-line" />
            <span className="aside-label">EDUCATION</span>
            <p>Mechanical Engineering<br />Covenant University</p>
            <p className="placeholder-note"></p>
          </aside>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-wrap section-block">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">02 / SELECTED WORK</p>
              <h2>Projects & engineering work.</h2>
            </div>
            <p className="heading-description">
              A selection of projects exploring design, modelling, robotics
              and practical problem-solving.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image-wrap">
                  {/* Replace the placeholder SVG in /public/images with your own image.
                      Keep the same filename, or update the image path here. */}
                  <img src={project.image} alt={project.imageAlt} className="project-image" />
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-content">
                  <p className="eyebrow project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                  <p className="project-status">{project.status}</p>
                  <p className="placeholder-note small-note">
                    
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <div className="section-heading">
          <p className="eyebrow">03 / CAPABILITIES</p>
          <h2>Skills & tools.</h2>
        </div>
        <div className="skills-list">
          {skills.map((skill, index) => (
            <div className="skill-row" key={skill.title}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{skill.title}</h3>
              <p>{skill.items}</p>
            </div>
          ))}
        </div>
        <p className="placeholder-note skills-note">
          
        </p>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-wrap section-block">
          <div className="section-heading">
            <p className="eyebrow">04 / EXPERIENCE</p>
            <h2>Learning, contributing, collaborating.</h2>
          </div>
          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-date">CURRENT</div>
              <div>
                <h3>Robotics Co-Lead · GDG, Covenant University</h3>
                <p>
                  Contributing to student-led robotics activities and practical
                  learning across robotics, electronics, mechanical design and programming.
                </p>
                <p className="placeholder-note">2026-Present</p>
              </div>
            </article>
            <article className="experience-item">
              <div className="experience-date">PART-TIME</div>
              <div>
                <h3>Mechanical Design · VROX</h3>
                <p>
                  Working as a Design Engineer using skills in Solidworks and Fusion 360 to design mechanical and robotics components and also in the creation of CAM toolpaths for machining. 
                </p>
                <p className="placeholder-note">2026-Present</p>
              </div>
            </article>
            <article className="experience-item">
              <div className="experience-date">ENGINEERING EXPERIENCE</div>
              <div>
                <h3>Student Work Experience Programme (SWEP)</h3>
                <p>
                  Practical exposure to engineering departments, workshop
                  practices, safety, technical drawing and cross-disciplinary work.
                </p>
                <p className="placeholder-note">2026</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="certifications">
        <div className="section-heading">
          <p className="eyebrow">05 / DEVELOPMENT</p>
          <h2>Certifications & learning.</h2>
        </div>
        <div className="cert-placeholder">
          <div className="cert-icon">↗</div>
          <div>
            <h3>HSE LEVELS 1,2,3</h3>
            <p>World Safety Organisation · 2026 · Completed</p>
          </div>
          <span className="placeholder-note"></span>
        </div>

        <div className="cert-placeholder">
          <div className="cert-icon">↗</div>
          <div>
            <h3>Autodesk Certified Professional: AutoCAD - Training</h3>
            <p>Autodesk · 2026 · Completed</p>
          </div>
          <span className="placeholder-note"></span>
        </div>

        <div className="cert-placeholder">
          <div className="cert-icon">↗</div>
          <div>
            <h3>Certified Solidworks Professional (CSWP)</h3>
            <p>Dassault Systemes · 2026 · In View</p>
          </div>
          <span className="placeholder-note"></span>
        </div>

        <div className="cert-placeholder">
          <div className="cert-icon">↗</div>
          <div>
            <h3>Intoduction to AI/Robotics</h3>
            <p>Cisco · 2025 · Completed</p>
          </div>
          <span className="placeholder-note"></span>
        </div>

        <div className="cert-placeholder">
          <div className="cert-icon">↗</div>
          <div>
            <h3>Building with LLMs</h3>
            <p>African Technology Forum · 2026 · Completed</p>
          </div>
          <span className="placeholder-note"></span>
        </div>

        <p className="placeholder-note"></p>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <p className="eyebrow">06 / CONTACT</p>
          <h2>Have a project or opportunity in mind?</h2>
          <p>
            I&apos;m interested in connecting with people working in mechanical
            engineering, robotics, automation and manufacturing.
          </p>
          <a
             href="https://mail.google.com/mail/?view=cm&fs=1&to=adewalebit@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            adewalebit@gmail.com
          </a>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/adewale-ebitigha-17a49b399/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/adewalebit-m" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="/Adewale_Ebitigha_CV.pdf" target="_blank" rel="noreferrer">Download CV ↗</a>
          </div>
          <p className="placeholder-note contact-note">
            
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <span>© 2026 Adewale Ebitigha</span>
          <span>Designed with curiosity. Built with purpose.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
