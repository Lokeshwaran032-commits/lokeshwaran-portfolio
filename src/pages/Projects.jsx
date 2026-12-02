import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Cloud,
  BriefcaseBusiness,
} from "lucide-react";
import "./Projects.css";
import SEO from "../components/SEO";
const projects = [
  {
    number: "01",
    category: "FINAL YEAR PROJECT",
    title: "API Sentinel Enterprise",
    subtitle: "API Security & Monitoring Platform",
    description:
      "A backend-focused security platform designed to protect APIs through authentication, access control, request rate limiting and activity monitoring.",
    features: [
      "JWT Authentication",
      "Role-Based Access Control",
      "API Rate Limiting",
      "Request Logging & Monitoring",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "MySQL",
      "JWT",
    ],
    icon: ShieldCheck,
    status: "IN DEVELOPMENT",
    github:
      "https://github.com/Lokeshwaran032-commits/API-Sentinel-Enterprise",
    featured: true,
    live: "https://api-sentinel-enterprise.vercel.app/",
  },
  {
    number: "02",
    category: "CLOUD COMPUTING",
    title: "Secure Cloud Backup System",
    subtitle: "Cloud-Based File Storage & Recovery",
    description:
      "A cloud backup solution focused on securely storing files by encrypting them before upload and supporting download, decryption and restoration.",
    features: [
      "File Encryption Before Upload",
      "AWS S3 Storage",
      "Automated Backup & Restore",
      "Linux and AWS CLI Workflows",
    ],
    technologies: [
      "AWS S3",
      "Linux",
      "Bash",
      "AWS CLI",
      "GPG",
      "SQLite",
    ],
    icon: Cloud,
    status: "INTERNSHIP PROJECT",
    github: null,
    featured: false,
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT",
    title: "Placement Portal",
    subtitle: "A Web-Based Placement Platform",
    description:
      "A web project focused on presenting placement-related information through a dedicated online portal.",
    features: [
      "Web-Based Interface",
      "Placement Information",
      "Accessible Online",
    ],
    technologies: ["Web Development"],
    icon: BriefcaseBusiness,
    status: "DEPLOYED",
    live: "https://placement-portal32.netlify.app/",
    github: "https://github.com/Lokeshwaran032-commits/Placement-Portal032",
    featured: false,
  },
  {
  number: "04",
  category: "BACKEND PROJECT",
  title: "Student Management REST API",
  subtitle: "RESTful Backend for Student Data Management",
  description:
    "A RESTful CRUD backend built with Java, Spring Boot, Spring Data JPA and MySQL to manage student records through a structured, layered architecture.",
  features: [
    "GET, POST, PUT & DELETE Endpoints",
    "Controller-Service-Repository Architecture",
    "Spring Dependency Injection",
    "JSON Serialization with Jackson",
    "Database Persistence with MySQL",
    "API Testing Using Insomnia",
  ],
  technologies: [
    "Java",
    "Spring Boot",
    "Spring Data JPA",
    "MySQL",
    "REST API",
    "Insomnia",
  ],
  icon: BriefcaseBusiness,
  status: "COMPLETED",
  github:
    "https://github.com/Lokeshwaran032-commits/Student-Management-REST-API",
  featured: false,
},
];

function Projects() {
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);
  const FeaturedIcon = featuredProject.icon;

  return (
    <main className="projects-page">
        <SEO
  title="Projects"
  description="Explore Lokeshwaran P.'s software projects, including API Sentinel Enterprise, a secure cloud backup system, a placement portal and a student management REST API."
/>
      {/* HERO */}
      <section className="projects-hero">
        <div className="projects-container">
          <motion.div
            className="projects-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="projects-eyebrow">
              <span className="projects-eyebrow-line" />
              SELECTED WORK / 2026—27
            </span>

            <h1>
              Ideas into
              <br />
              <span>working</span> software.
            </h1>

            <div className="projects-hero-bottom">
              <p>
                A collection of projects where I explore backend
                engineering, application security and practical
                software development.
              </p>

              <span className="projects-count">
                04 <span>PROJECTS</span>
              </span>
            </div>
          </motion.div>

          <div className="projects-hero-index">
            <span>ENGINEERING / 001</span>
            <span>BUILDING THROUGH PRACTICE</span>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="featured-project-section">
        <div className="projects-container">
          <div className="projects-section-heading">
            <span className="projects-section-label">
              <span>01</span> / FEATURED PROJECT
            </span>
            <span className="projects-section-note">
              CURRENT FOCUS
            </span>
          </div>

          <motion.article
            className="featured-project-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
          >
            <div className="featured-project-visual">
              <div className="featured-visual-top">
                <span>PROJECT / 001</span>
                <span>BACKEND ENGINEERING</span>
              </div>

              <div className="featured-visual-center">
                <div className="featured-icon-wrap">
                  <FeaturedIcon size={66} strokeWidth={1.2} />
                </div>
                <span className="featured-visual-name">
                  API<span>_</span>SENTINEL
                </span>
                <span className="featured-visual-caption">
                  SECURITY / CONTROL / VISIBILITY
                </span>
              </div>

              <span className="featured-visual-watermark">
                01
              </span>

              <div className="featured-visual-bottom">
                <span>JAVA + SPRING BOOT</span>
                <span>2026 — 2027</span>
              </div>
            </div>

            <div className="featured-project-content">
              <div className="project-meta-row">
                <span>{featuredProject.category}</span>
                <span className="project-status">
                  <span className="status-dot" />
                  {featuredProject.status}
                </span>
              </div>

              <h2>{featuredProject.title}</h2>
              <h3>{featuredProject.subtitle}</h3>

              <p className="featured-project-description">
                {featuredProject.description}
              </p>

              <div className="project-features">
                <span className="project-detail-label">
                  CORE CAPABILITIES
                </span>

                <ul>
                  {featuredProject.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="project-technologies">
                {featuredProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="featured-project-actions">
  <a
    href={featuredProject.github}
    target="_blank"
    rel="noreferrer"
    className="project-button"
  >
    GITHUB
    <ArrowUpRight size={18} />
  </a>

  <a
    href={featuredProject.live}
    target="_blank"
    rel="noreferrer"
    className="project-button"
  >
    LIVE DEMO
    <ArrowUpRight size={18} />
  </a>
</div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* OTHER PROJECTS */}
      <section className="other-projects-section">
        <div className="projects-container">
          <div className="projects-section-heading">
            <span className="projects-section-label">
              <span>02</span> / OTHER WORK
            </span>
            <span className="projects-section-note">
              EXPERIMENTS & EXPERIENCE
            </span>
          </div>

          <div className="other-projects-grid">
            {otherProjects.map((project, index) => {
              const ProjectIcon = project.icon;

              return (
                <motion.article
                  className="other-project-card"
                  key={project.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                >
                  <div className="other-project-top">
                    <span className="other-project-number">
                      {project.number}
                    </span>
                    <ProjectIcon size={30} strokeWidth={1.4} />
                  </div>

                  <span className="other-project-category">
                    {project.category}
                  </span>

                  <h2>{project.title}</h2>
                  <h3>{project.subtitle}</h3>

                  <p className="other-project-description">
                    {project.description}
                  </p>

                  <div className="other-project-features">
                    {project.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>

                  <div className="other-project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

<div className="other-project-links">
  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className="project-button"
    >
      GITHUB
      <ArrowUpRight size={18} />
    </a>
  )}

  {project.live && (
    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      className="project-button"
    >
      LIVE DEMO
      <ArrowUpRight size={18} />
    </a>
  )}
</div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="projects-closing">
        <div className="projects-container">
          <span className="projects-eyebrow">
            WHAT'S NEXT?
          </span>

          <h2>
            Still building.
            <br />
            <span>Always learning.</span>
          </h2>

          <p>
            Every project is another opportunity to learn,
            experiment and become a better engineer.
          </p>

   <Link to="/contact" className="projects-contact-link">
  Let's Connect
  <ArrowUpRight size={18} />
</Link>

          <div className="projects-closing-index">
            <span>LOKESHWARAN P.</span>
            <span>END OF SELECTED WORK</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Projects;
