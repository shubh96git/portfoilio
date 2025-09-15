import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
  ArrowRight,
  Code,
  Cpu,
  Server,
  Database,
  Award,
  GraduationCap,
  Briefcase,
  Send,
} from "lucide-react";
import "../css/Portfolio.css";

// --- Data ---
const portfolioData = {
  name: "Shubham Tidke",
  title: "Java Backend Developer & Full-Stack Enthusiast",
  tagline: "I build robust, scalable, and efficient software solutions.",
  description:
    "I specialize in creating reliable backend services using Java and Spring, crafting responsive frontends with React, and deploying resilient systems on the cloud. My focus is on writing clean, maintainable code and applying pragmatic engineering principles to solve complex problems.",
  contact: {
    email: "shubham@example.dev",
    github: "https://github.com/shubhamtidke",
    linkedin: "https://linkedin.com/in/shubham-tidke-profile",
  },
  resumeUrl: "/shubham-tidke-resume.pdf",
};

const skills = [
  { name: "Java", level: 95, icon: <Cpu size={20} />, category: "Backend" },
  { name: "Spring Boot", level: 90, icon: <Server size={20} />, category: "Backend" },
  { name: "ReactJS", level: 85, icon: <Code size={20} />, category: "Frontend" },
  { name: "SQL & JPA", level: 88, icon: <Database size={20} />, category: "Backend" },
  { name: "Docker", level: 80, icon: <Server size={20} />, category: "DevOps" },
  { name: "Kubernetes", level: 70, icon: <Server size={20} />, category: "DevOps" },
  { name: "AWS", level: 75, icon: <Server size={20} />, category: "Cloud" },
  { name: "CI/CD", level: 80, icon: <Code size={20} />, category: "DevOps" },
];

const projects = [
  {
    title: "EILMT Translation Platform",
    description:
      "A full-stack translation management system with a React frontend, Spring Boot backend, and advanced Solr search integration.",
    tech: ["React", "Spring Boot", "Solr", "MySQL", "Docker"],
    link: "#",
    source: "#",
  },
  {
    title: "Concurrent Booking System",
    description:
      "A high-concurrency seat-locking system inspired by BookMyShow, using ReentrantLock and Redis for state management.",
    tech: ["Java", "Spring", "Redis", "Concurrency"],
    link: "#",
    source: "#",
  },
];

const experience = [
  {
    role: "Java Full Stack Developer",
    company: "CDAC Project (Kanthasth 2.0)",
    period: "2023 - Present",
    details:
      "Worked on backend services with Spring Boot, frontend with ReactJS, and integrated Solr for search. Collaborated with MoHA for enhancements.",
  },
  {
    role: "Intern",
    company: "Hackathon (MERN stack)",
    period: "2022",
    details: "Built and deployed a MERN stack app that won the hackathon.",
  },
];

const education = [
  {
    degree: "PG Diploma in Advanced Computing",
    school: "CDAC Pune",
    year: "2023",
  },
  {
    degree: "B.Tech in Computer Engineering",
    school: "XYZ University",
    year: "2021",
  },
];

const achievements = [
  "Winner of MERN Hackathon",
  "Recognition at Hindi Diwas by Hon. Amit Shah for Kanthasth 2.0",
  "Developed tools for translation and domain term extraction",
];

// --- Animations ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 12 } },
};

// --- Components ---
const SkillBar = ({ skill }) => {
  const controls = useAnimation();
  const [inView, setInView] = useState(false);
  const ref = React.useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      controls.start({
        width: `${skill.level}%`,
        transition: { duration: 1.2 },
      });
    }
  }, [inView, controls, skill.level]);

  return (
    <motion.div className="skill-item" variants={itemVariants}>
      <div className="skill-header">
        {skill.icon}
        <span>{skill.name}</span>
        <span>{skill.level}%</span>
      </div>
      <div ref={ref} className="skill-bar-bg">
        <motion.div className="skill-bar-fill" initial={{ width: "0%" }} animate={controls} />
      </div>
    </motion.div>
  );
};

const ProjectCard = ({ project }) => (
  <motion.div className="project-card" variants={itemVariants} whileHover={{ y: -8, scale: 1.02 }}>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <div className="tags">
      {project.tech.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
    <div className="links">
      <a href={project.link}>
        View Demo <ArrowRight size={14} />
      </a>
      <a href={project.source}>Source Code</a>
    </div>
  </motion.div>
);

const Section = ({ title, children, id }) => (
  <motion.section id={id} className="section" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}>
    <h2>{title}</h2>
    <div className="divider"></div>
    {children}
  </motion.section>
);

// --- Main App ---
export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDarkMode(prefersDark);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <span className="logo">ST.</span>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </nav>
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="theme-btn">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1>{portfolioData.title}</h1>
        <p>{portfolioData.description}</p>
        <div className="hero-btns">
          <a href={`mailto:${portfolioData.contact.email}`} className="btn-primary">
            <Mail size={16} /> Get In Touch
          </a>
          <a href={portfolioData.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            View Resume
          </a>
        </div>
      </section>

      {/* About */}
      <Section title="About Me" id="about">
        <p>
          Hi, I’m <strong>{portfolioData.name}</strong>. {portfolioData.description}
        </p>
      </Section>

      {/* Projects */}
      <Section title="Projects" id="projects">
        <motion.div className="grid" variants={containerVariants} initial="hidden" whileInView="visible">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </motion.div>
      </Section>

      {/* Skills */}
      <Section title="Skills" id="skills">
        <motion.div className="grid" variants={containerVariants} initial="hidden" whileInView="visible">
          {skills.map((s) => (
            <SkillBar key={s.name} skill={s} />
          ))}
        </motion.div>
      </Section>

      {/* Experience */}
      <Section title="Experience" id="experience">
        {experience.map((exp, idx) => (
          <motion.div key={idx} className="exp-card" variants={itemVariants}>
            <h3>{exp.role} @ {exp.company}</h3>
            <span>{exp.period}</span>
            <p>{exp.details}</p>
          </motion.div>
        ))}
      </Section>

      {/* Education */}
      <Section title="Education" id="education">
        {education.map((edu, idx) => (
          <motion.div key={idx} className="edu-card" variants={itemVariants}>
            <h3>{edu.degree}</h3>
            <span>{edu.school} - {edu.year}</span>
          </motion.div>
        ))}
      </Section>

      {/* Achievements */}
      <Section title="Achievements" id="achievements">
        <ul>
          {achievements.map((a, idx) => (
            <motion.li key={idx} variants={itemVariants}>{a}</motion.li>
          ))}
        </ul>
      </Section>

      {/* Contact */}
      <Section title="Contact" id="contact">
        <p>Let’s build something great together! Reach me at <a href={`mailto:${portfolioData.contact.email}`}>{portfolioData.contact.email}</a></p>
        <div className="contact-links">
          <a href={portfolioData.contact.github}><Github size={20} /> GitHub</a>
          <a href={portfolioData.contact.linkedin}><Linkedin size={20} /> LinkedIn</a>
        </div>
      </Section>

      {/* Footer */}
      <footer className="footer">
        <a href={portfolioData.contact.github}><Github size={20} /></a>
        <a href={portfolioData.contact.linkedin}><Linkedin size={20} /></a>
        <p>© {new Date().getFullYear()} {portfolioData.name}</p>
      </footer>
    </div>
  );
}
