import { motion } from 'motion/react'
import {
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'

const Scene = lazy(() => import('./components/SpaceScene'))
const currentYear = new Date().getFullYear()

const navItems = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact']

const skills = {
  'Programming Languages': ['C', 'C++', 'C#', 'JavaScript', 'Python', 'Java'],
  'Frontend Development': ['React.js', 'Bootstrap', 'jQuery', 'HTML', 'CSS'],
  'Backend Development': ['Python Flask', 'Java Spring', 'ASP.NET Core MVC', 'Node.js', 'Express.js'],
  Database: ['MySQL'],
  'AI & Machine Learning': ['Python ML Fundamentals', 'Deep Learning Fundamentals', 'RAG', 'LangChain', 'AI Agents'],
  'Tools & Technologies': ['VS Code', 'Visual Studio', 'MySQL Workbench', 'Google Colab', 'Postman', 'Git', 'GitHub', 'Maven', 'Swagger', 'Turbo C'],
}

const projects = [
  ['Samudra AI', 'AI/ML-based maritime monitoring system for detecting suspicious ships, unusual vessel movements and potential maritime security threats.', 'AI / ML'],
  ['Travel Tribe', 'A full-stack platform for organizing and managing trips.', 'Full Stack'],
  ['Job Scraper', 'An AI-agent-based solution for discovering jobs and assisting with the application process.', 'AI Agents'],
  ['AI Shield', 'An Operating Systems project involving CPU scheduling simulation.', 'Operating Systems'],
  ['Digital Asset Management', 'A design-thinking project for managing assets with a digital platform and QR-based asset website.', 'Design / QR'],
  ['IoT-Controlled Toy Car', 'An IoT-based toy car with automatic and mobile-operated control.', 'IoT'],
] as const

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div className="section-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home" aria-label="Go to home">
          <span>YG</span>
        </a>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => {
            const sectionId = item.toLowerCase()
            return (
              <a
                key={item}
                className={activeSection === sectionId ? 'active' : ''}
                href={`#${sectionId}`}
                onClick={closeMenu}
                aria-current={activeSection === sectionId ? 'page' : undefined}
              >
                {item}
              </a>
            )
          })}
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }}>
          <div className="status-pill"><span /> Available for opportunities</div>
          <p className="hero-kicker">Software Developer <b>•</b> AI Enthusiast <b>•</b> Technology Explorer</p>
          <h1>Yash<br /><span>Gawade</span></h1>
          <h2>Building in the World of AI.</h2>
          <p className="hero-intro">I explore software engineering, artificial intelligence and emerging technologies, transforming ideas into meaningful projects through curiosity, creativity and problem-solving.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore My Work</a>
            <a className="button secondary" href="#contact">Contact Me</a>
          </div>
          <p className="location"><MapPin size={15} /> Pune, Maharashtra, India</p>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }}>
          <div className="scene">
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </div>
          <div className="avatar-fallback" aria-label="Yash Gawade profile illustration">
            <div className="avatar-ring">
              <div className="avatar-head">YG</div>
            </div>
          </div>
          <div className="floating-label label-one">AI / ML</div>
          <div className="floating-label label-two">Full Stack</div>
        </motion.div>
      </section>

      <section className="section" id="about">
        <SectionHeading eyebrow="01 / About" title="Curious by nature. Built by practice." />
        <div className="about-layout">
          <div className="about-card">
            <p>I’m a software developer interested in building practical solutions across <strong>full-stack development</strong>, <strong>artificial intelligence</strong> and emerging technologies.</p>
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <SectionHeading eyebrow="02 / Education" title="Academic journey" />
        <div className="timeline">
          <article className="timeline-card featured">
            <div className="timeline-icon"><GraduationCap /></div>
            <div><span className="card-period">2025–2028</span><h3>B.Tech — Computer Science and Artificial Intelligence</h3><p>Vishwakarma Institute of Technology, Pune</p></div>
            <span className="score">Expected 2028</span>
          </article>
          <article className="timeline-card">
            <div className="timeline-icon"><GraduationCap /></div>
            <div><span className="card-period">2022–2025</span><h3>Diploma — Computer Science and IoT</h3><p>Cusrow Wadia Institute of Technology, Pune</p></div>
            <span className="score">93%</span>
          </article>
          <article className="timeline-card">
            <div className="timeline-icon"><GraduationCap /></div>
            <div><span className="card-period">Secondary Education</span><h3>10th Standard</h3><p>Chaudhari Patil English Medium School, Rajgurunagar, Pune</p></div>
            <span className="score">90%</span>
          </article>
        </div>
        <div className="certifications">
          <article><Award size={20} /><div><h3>IBM DevOps and Software Engineering Specialization</h3><p>Coursera</p></div></article>
          <article><Award size={20} /><div><h3>Technology and Entrepreneurship Specialization</h3><p>Arizona State University, Coursera</p></div></article>
        </div>
      </section>

      <section className="section" id="skills">
        <SectionHeading eyebrow="03 / Skills" title="Tools I work with" />
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <article className="skill-card" key={category}>
              <h3>{category}</h3>
              <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <SectionHeading eyebrow="04 / Projects" title="Selected work" />
        <div className="projects-grid">
          {projects.map(([title, description, type], index) => (
            <motion.article className="project-card" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <div className={`project-art art-${index + 1}`}><div className="project-number">0{index + 1}</div><div className="project-orbit" /></div>
              <div className="project-content">
                <span>{type}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <SectionHeading eyebrow="05 / Experience" title="Professional experience" />
        <article className="experience-card">
          <div className="experience-logo"><BriefcaseBusiness /></div>
          <div className="experience-main">
            <span>6-week internship</span>
            <h3>Developer Intern — FySocial</h3>
            <p className="experience-location"><MapPin size={14} /> Baner, Pune</p>
            <p>Worked on a client-focused portfolio and social media management platform, contributing to frontend and backend development, website development and API integration.</p>
            <div className="tag-row">{['React', 'JavaScript', 'HTML', 'CSS', '.NET', 'Node.js', 'MySQL'].map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
        </article>
      </section>

      <section className="section" id="achievements">
        <SectionHeading eyebrow="06 / Achievements" title="Milestones" />
        <div className="achievement-grid">
          <article><div className="achievement-icon"><Award /></div><span>Hackathon</span><h3>Oddo X VIT Hackathon</h3><p>Reached Round 2.</p></article>
          <article className="winner"><div className="achievement-icon"><Award /></div><span>2nd Prize</span><h3>Samudra AI Research Paper</h3><p>Presented at Anantrao Pawar College, Pune. The paper is yet to be published.</p></article>
        </div>
        <div className="interests">
          <h3>Beyond Technology</h3>
          <div><span>Travelling</span><span>Bikes & Cars</span><span>Racing & Motorsports</span></div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <SectionHeading eyebrow="07 / Contact" title="Let’s build something meaningful." />
        <div className="contact-grid">
          <div className="contact-details">
            <a href="mailto:yashgavde9@gmail.com"><Mail /><div><span>Email</span><strong>yashgavde9@gmail.com</strong></div></a>
            <a href="tel:+91902274918"><Phone /><div><span>Phone</span><strong>902274918</strong></div></a>
            <div className="contact-detail"><MapPin /><div><span>Location</span><strong>Pune, Maharashtra, India</strong></div></div>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <div className="form-row"><label>Name<input name="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" placeholder="you@example.com" required /></label></div>
            <label>Subject<input name="subject" placeholder="What would you like to discuss?" required /></label>
            <label>Message<textarea name="message" placeholder="Tell me about your idea..." rows={5} required /></label>
            <button className="button primary" type="submit">Send Message</button>
            <p className="form-note">Form UI only — a backend or email service is needed for delivery.</p>
          </form>
        </div>
      </section>

      <footer><a className="brand" href="#home"><span>YG</span></a><p>© {currentYear} Yash Gawade</p><a href="#home">Back to top ↑</a></footer>
    </main>
  )
}

export default App
