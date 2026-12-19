
import InteractiveHero from './components/InteractiveHero'
import './App.css'

const projects = [
  {
    number: '01',
    name: 'GeoFloodAI',
    category: 'AI · Geospatial Intelligence',
    description:
      'A team-developed flood risk prediction and safe evacuation project using rainfall, elevation, land-use and slope data. Includes road-network analysis to identify safer evacuation routes.',
    stack: 'Python · Machine Learning · GIS · OSMnx · NetworkX',
    github: 'https://github.com/sirikolajahnavisrividya',
  },
  {
    number: '02',
    name: 'StockShield',
    category: 'Data · Financial Technology',
    description:
      'A stock and portfolio risk analysis application featuring watchlists, portfolio tracking, scenario analysis and exportable risk reports. Includes returns, annualised volatility and maximum drawdown metrics.',
    stack: 'Python · React · FastAPI · Supabase',
    github: 'https://github.com/sirikolajahnavisrividya/StockShield',
  },
  {
    number: '03',
    name: 'Elevora',
    category: 'AI · Education Technology',
    description:
      'A student-success platform combining academic risk assessment, timetable support, textbook question answering and revision assistance.',
    stack: 'Python · Machine Learning · Data Analysis',
    github:
      'https://github.com/sirikolajahnavisrividya/Elevora-Student-Success-Platform',
  },
  {
    number: '04',
    name: 'AI Code Analyzer',
    category: 'AI · Developer Tools',
    description:
      'A code analysis application designed to help developers identify potential security, quality and performance issues and receive improvement suggestions.',
    stack: 'Python · React · FastAPI · AI',
    github:
      'https://github.com/sirikolajahnavisrividya/ai-code-analyzer',
  },
  {
    number: '05',
    name: 'InsightPilot',
    category: 'AI · Business Intelligence',
    description:
      'An AI-powered assistant under development that aims to help users interact with Power BI business data through natural language and DAX generation.',
    stack: 'TypeScript · Node.js · Express · Power BI · Ollama',
    github:
      'https://github.com/sirikolajahnavisrividya/InsightPilot',
    status: 'In progress',
  },
]

const skills = [
  'Python (Basic)',
  'SQL (Fundamentals)',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Node.js',
  'Express.js',
  'FastAPI',
  'MongoDB',
  'Supabase',
  'Power BI · DAX',
  'Machine Learning',
  'LLM Integration',
  'Git & GitHub',
  'Data Analysis',
  'Product Thinking',
]

const internships = [
  {
    number: '01',
    name: 'Azure AI/ML Intern',
    organisation: 'CloudX AI Institute',
    period: 'May 2026 · 1.5 months',
    description:
      'Worked with large volumes of online shopping platform data and used Python to organise and analyse datasets. Prepared structured business reports to present findings from e-commerce data.',
    detail: 'Azure AI/ML Internship',
  },
  {
    number: '02',
    name: 'SOC Analyst Intern',
    organisation: 'Cyberthreya',
    period: 'July 2025',
    description:
      'Learned about common cybersecurity attacks, attack methods and fundamental security concepts. Gained introductory exposure to Microsoft Azure and cybersecurity threat awareness.',
    detail: 'Cybersecurity and SOC fundamentals',
  },
]

const certifications = [
  {
    name: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    detail: 'Completed · November 2026',
  },
  {
    name: 'SOC Analyst L1',
    issuer: 'Cyberthreya',
    detail: 'September 2026',
  },
  {
    name: 'Network Defence',
    issuer: 'Cisco',
    detail: 'Learning certificate',
  },
  {
    name: 'Claude Code 101',
    issuer: 'Anthropic',
    detail: 'Learning badge',
  },
  {
    name: 'Claude Platform 101',
    issuer: 'Anthropic',
    detail: 'Learning badge',
  },
  {
    name: 'Introduction to MCP',
    issuer: 'Anthropic',
    detail: 'Learning badge',
  },
]

function App() {
  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">
          JSV<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#internships">Experience</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-contact" href="mailto:jsirikola@gmail.com">
          Let's talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              AI & ML UNDERGRADUATE · PRODUCT ENTHUSIAST
            </p>

            <h1>
              Where Product Thinking Meets
              <span> Intelligent Technology.</span>
            </h1>

            <p className="hero-description">
              I'm Jahnavi — an aspiring product professional and AI/ML
              developer who enjoys turning ideas into thoughtful digital
              experiences through technology, data and design.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore Projects <span>↗</span>
              </a>

              <a className="secondary-button" href="#contact">
                Get in touch
              </a>
            </div>

            <div className="hero-meta">
              <span>Based in India</span>
              <span className="meta-divider" />
              <span>Open to opportunities</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-label">A LITTLE ABOUT MY WORLD</div>
            <InteractiveHero />
            <p className="interaction-hint">
              Move your cursor around the character
            </p>
            <div className="visual-decoration">✳</div>
          </div>

          <div className="hero-index">01 / INTRODUCTION</div>
        </section>

        {/* ABOUT */}
        <section className="about-section section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 — ABOUT ME</p>
            <h2>
              Curiosity meets <span>creation.</span>
            </h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              I believe good technology starts with understanding people
              and the problems worth solving.
            </p>

            <div className="about-details">
              <p>
                I'm pursuing a B.Tech in Artificial Intelligence and
                Machine Learning at Anil Neerukonda Institute of Technology
                & Science, Visakhapatnam (2023–2027).
              </p>

              <p>
                My interests span product management, AI applications,
                data analysis and software development. I enjoy exploring
                how technology can become useful, accessible and
                meaningful products.
              </p>
            </div>
          </div>

          <div className="education-card">
            <span className="card-kicker">EDUCATION</span>
            <div>
              <h3>B.Tech — Artificial Intelligence & Machine Learning</h3>
              <p>
                Anil Neerukonda Institute of Technology & Science
              </p>
              <p>CGPA: 7.83/10</p>
            </div>
            <span className="education-year">2023 — 2027</span>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">02 — WHAT I WORK WITH</p>
            <h2>
              Tools, technologies <span>& ideas.</span>
            </h2>
          </div>

          <p className="section-intro">
            A growing toolkit across software engineering, AI,
            data analysis and product development.
          </p>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{skill}</span>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects-section section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">03 — SELECTED WORK</p>
            <h2>
              Ideas turned into <span>projects.</span>
            </h2>
          </div>

          <p className="section-intro">
            Projects exploring AI, data, software and practical
            problem-solving.
          </p>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>

                <div className="project-main">
                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <p className="project-stack">
                    {project.stack}
                  </p>

                  {project.status && (
                    <p className="project-category">
                      {project.status}
                    </p>
                  )}
                </div>

                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={'View ' + project.name + ' on GitHub'}
                >
                  ↗
                </a>
              </article>
            ))}
          </div>

          <a
            className="text-link"
            href="https://github.com/sirikolajahnavisrividya"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore my GitHub <span>↗</span>
          </a>
        </section>

        {/* INTERNSHIPS */}
        <section className="section" id="internships">
          <div className="section-heading">
            <p className="eyebrow">04 — PROFESSIONAL EXPERIENCE</p>
            <h2>
              Learning through <span>experience.</span>
            </h2>
          </div>

          <p className="section-intro">
            Internship experience across artificial intelligence,
            business data analysis and cybersecurity.
          </p>

          <div className="projects-list">
            {internships.map((internship) => (
              <article
                className="project-card"
                key={internship.number}
              >
                <span className="project-number">
                  {internship.number}
                </span>

                <div className="project-main">
                  <p className="project-category">
                    {internship.organisation} · {internship.period}
                  </p>

                  <h3>{internship.name}</h3>

                  <p className="project-description">
                    {internship.description}
                  </p>

                  <p className="project-stack">
                    {internship.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* JOB SIMULATION */}
        <section className="section" id="simulations">
          <div className="section-heading">
            <p className="eyebrow">05 — PRACTICAL LEARNING</p>
            <h2>
              Applying knowledge to <span>real-world scenarios.</span>
            </h2>
          </div>

          <div className="projects-list">
            <article className="project-card">
              <span className="project-number">01</span>

              <div className="project-main">
                <p className="project-category">
                  FORAGE · VIRTUAL JOB SIMULATION
                </p>

                <h3>GenAI Powered Data Analytics Job Simulation</h3>

                <p className="project-description">
                  Completed practical tasks involving exploratory data
                  analysis, risk profiling, AI-supported delinquency
                  prediction, business reporting, data storytelling
                  and an AI-driven collections strategy.
                </p>

                <p className="project-stack">
                  Completed November 2026
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section
          className="certifications-section section"
          id="certifications"
        >
          <div className="section-heading">
            <p className="eyebrow">06 — CERTIFICATIONS & BADGES</p>
            <h2>
              Learning never <span>stops.</span>
            </h2>
          </div>

          <div className="projects-list">
            {certifications.map((certificate, index) => (
              <article
                className="project-card"
                key={certificate.name}
              >
                <span className="project-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="project-main">
                  <p className="project-category">
                    {certificate.issuer}
                  </p>

                  <h3>{certificate.name}</h3>

                  <p className="project-stack">
                    {certificate.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section" id="contact">
          <p className="eyebrow">07 — GET IN TOUCH</p>

          <h2>
            Have an idea? Let's make it <span>real.</span>
          </h2>

          <p>
            I'm interested in internships, early-career opportunities
            and conversations around AI, products, data and technology.
          </p>

          <a
            className="primary-button"
            href="mailto:jsirikola@gmail.com"
          >
            Email me <span>↗</span>
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/sirikolajahnavisrividya"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a href="mailto:jsirikola@gmail.com">
              jsirikola@gmail.com ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          JSV<span>.</span>
        </a>

        <p>Designed & built with curiosity.</p>

        <span>© 2026 Jahnavi Sri Vidya</span>
      </footer>
    </>
  )
}

export default App
