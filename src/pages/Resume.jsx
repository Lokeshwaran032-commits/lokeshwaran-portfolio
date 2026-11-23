
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  FileText,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Code2,
} from "lucide-react";
import "./Resume.css";
import SEO from "../components/SEO";

const resumeSections = [
  {
    number: "01",
    title: "Education",
    heading: "Bachelor of Engineering",
    subtitle: "Computer Science and Engineering",
    organization: "University College of Engineering, Arni",
    period: "2023 — 2027",
    detail: "Currently pursuing",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Experience",
    heading: "Cloud Computing Intern",
    subtitle: "Eagle-HiTech Softclou Pvt. Ltd.",
    organization: "Kodambakkam, Chennai",
    period: "June — July 2026",
    detail: "On-site Internship",
    icon: BriefcaseBusiness,
  },
  {
    number: "03",
    title: "Technical Focus",
    heading: "Backend Development",
    subtitle: "Java · Spring Boot · REST APIs",
    organization: "MySQL · Spring Security · AWS Fundamentals",
    period: "Core Interest",
    detail: "Building practical software systems",
    icon: Code2,
  },
];

const highlights = [
  "Java and Object-Oriented Programming",
  "Spring Boot and Spring Security",
  "REST API Development",
  "MySQL and Spring Data JPA",
  "React and JavaScript Fundamentals",
  "Git, GitHub and AWS Fundamentals",
];

export default function Resume() {
  return (
    <main className="resume-page">
        <SEO
  title="Resume"
  description="View or download Lokeshwaran P.'s resume, including education, technical skills, cloud internship experience and software engineering projects."
/>
      <section className="resume-hero">
        <motion.div
          className="resume-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">
            <span className="label-line"></span>
            PROFESSIONAL PROFILE / 2026
          </span>

          <h1>
            A closer look
            <br />
            at my <span>journey.</span>
          </h1>

          <p className="resume-intro">
            A concise overview of my education, technical interests,
            experience and the projects I build as an aspiring software
            engineer.
          </p>

          <div className="resume-hero-actions">
            <a
              href="/assets/resume.pdf"
              download="Lokeshwaran_Resume.pdf"
              className="resume-download-button"
            >
              <ArrowDownToLine size={19} />
              DOWNLOAD RESUME
            </a>

            <a
              href="/assets/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="resume-preview-link"
            >
              PREVIEW PDF
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="resume-document-visual"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="resume-document">
            <div className="document-topline">
              <span>LP. / PROFILE</span>
              <span>2026</span>
            </div>

            <div className="document-monogram">LP.</div>

            <span className="document-caption">SOFTWARE ENGINEERING</span>

            <div className="document-divider"></div>

            <h2>Lokeshwaran P.</h2>
            <p>Aspiring Software Engineer</p>

            <div className="document-lines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="document-bottom">
              <span>JAVA / BACKEND / APIs</span>
              <FileText size={21} />
            </div>
          </div>

          <span className="resume-visual-note">
            FIG. 05 — PROFESSIONAL DOCUMENT
          </span>
        </motion.div>
      </section>

      <section className="resume-details">
        <div className="resume-section-heading">
          <div>
            <span className="section-label">AT A GLANCE / 01</span>
            <h2>The essentials.</h2>
          </div>

          <span className="resume-section-index">01 — 03</span>
        </div>

        <div className="resume-timeline">
          {resumeSections.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="resume-timeline-item"
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="resume-item-number">{item.number}</span>

                <div className="resume-item-icon">
                  <Icon size={22} />
                </div>

                <div className="resume-item-content">
                  <span className="resume-item-category">{item.title}</span>
                  <h3>{item.heading}</h3>
                  <p className="resume-item-subtitle">{item.subtitle}</p>
                  <p className="resume-item-organization">
                    {item.organization}
                  </p>
                </div>

                <div className="resume-item-period">
                  <span>{item.period}</span>
                  <small>{item.detail}</small>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="resume-skills-section">
        <div className="resume-skills-heading">
          <span className="section-label">TECHNICAL TOOLKIT / 02</span>
          <h2>What I work with.</h2>
          <p>
            Technologies and tools I use while developing, testing and
            understanding software applications.
          </p>
        </div>

        <div className="resume-highlights">
          {highlights.map((skill, index) => (
            <div className="resume-highlight" key={skill}>
              <span>0{index + 1}</span>
              <p>{skill}</p>
              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </section>

      <section className="resume-contact-section">
        <div className="resume-contact-top">
          <span className="section-label">NEXT CHAPTER / 03</span>
          <MapPin size={20} />
          <span>THIRUVANNAMALAI, INDIA</span>
        </div>

        <h2>
          Let's build
          <br />
          something <span>meaningful.</span>
        </h2>

        <div className="resume-contact-bottom">
          <p>
            Interested in discussing opportunities, software engineering
            or potential collaborations?
          </p>

          <a href="/contact" className="resume-contact-link">
            GET IN TOUCH
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
    </main>
  );
}
