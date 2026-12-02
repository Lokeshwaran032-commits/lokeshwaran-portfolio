import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  Globe2,
  Cloud,
  Terminal,
  Layers3,
} from "lucide-react";

import "./Skills.css";
import SEO from "../components/SEO";

const skillGroups = [
  {
    number: "01",
    title: "Backend Engineering",
    description:
      "Building application logic, developing APIs and understanding how backend systems work.",
    icon: Code2,
    skills: [
      { name: "Java", level: "Core" },
      { name: "Object-Oriented Programming", level: "Core" },
      { name: "Spring Boot", level: "Practical" },
      { name: "Spring Security", level: "Practical" },
      { name: "REST APIs", level: "Practical" },
    ],
  },
  {
    number: "02",
    title: "Database Technologies",
    description:
      "Working with relational databases, data persistence and application-level database integration.",
    icon: Database,
    skills: [
      { name: "MySQL", level: "Practical" },
      { name: "JDBC", level: "Fundamentals" },
      { name: "Hibernate", level: "Learning" },
      { name: "Spring Data JPA", level: "Learning" },
    ],
  },
  {
    number: "03",
    title: "Frontend Development",
    description:
      "Creating responsive interfaces and connecting frontend applications with backend services.",
    icon: Globe2,
    skills: [
      { name: "HTML", level: "Fundamentals" },
      { name: "CSS", level: "Fundamentals" },
      { name: "JavaScript", level: "Fundamentals" },
      { name: "React", level: "Learning" },
    ],
  },
  {
    number: "04",
    title: "Tools & Cloud",
    description:
      "Using development tools and exploring cloud infrastructure and Linux environments.",
    icon: Cloud,
    skills: [
      { name: "Git & GitHub", level: "Practical" },
      { name: "Postman / Insomnia", level: "Practical" },
      { name: "Linux", level: "Fundamentals" },
      { name: "AWS", level: "Fundamentals" },
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Understand the fundamentals",
    description:
      "Build a strong foundation before moving towards complex engineering concepts.",
  },
  {
    number: "02",
    title: "Learn by building",
    description:
      "Apply technical knowledge through practical projects and real development challenges.",
  },
  {
    number: "03",
    title: "Keep improving",
    description:
      "Continuously strengthen existing skills and explore better engineering practices.",
  },
];

function Skills() {
  return (
    <main className="skills-page">
      {/* HERO */}
      <section className="skills-hero">
        <div className="container">
          <div className="skills-topline">
            <span>EXPERTISE / 002</span>
            <span>TOOLS, TECHNOLOGIES & CAPABILITIES</span>
          </div>
<SEO
  title="Technical Expertise"
  description="Explore Lokeshwaran P.'s technical skills in Java, Spring Boot, Spring Security, REST APIs, MySQL, React and AWS fundamentals."
/>
          <div className="skills-hero-content">
            <motion.div
              className="skills-hero-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="skills-eyebrow">
                MY TECHNICAL TOOLKIT
              </span>

              <h1>
                WHAT I
                <br />
                <span>WORK</span> WITH.
              </h1>

              <div className="skills-hero-bottom">
                <span>LEARN / BUILD / IMPROVE</span>
                <ArrowUpRight size={23} />
              </div>
            </motion.div>

            <motion.div
              className="skills-hero-description"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="skills-section-number">
                01 / TECHNICAL OVERVIEW
              </span>

              <p className="skills-lead">
  I turn ideas into working software, with a focus on
  <span> backend systems, secure APIs </span>
  and practical engineering.
</p>

<p className="skills-description">
  From Java and Spring Boot to databases and cloud
  technologies, I'm continuously building the skills
  to engineer better applications.
</p>

              <div className="skills-focus">
                <Terminal size={17} />
                <span>PRIMARY FOCUS: BACKEND DEVELOPMENT</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED FOCUS */}
      <section className="skills-feature">
        <div className="container">
          <div className="skills-feature-grid">
            <div className="skills-feature-label">
              <span className="skills-section-number">
                02 / PRIMARY FOCUS
              </span>
              <span className="skills-feature-index">01 — 04</span>
            </div>

            <div className="skills-feature-content">
              <span className="skills-small-label">
                BACKEND DEVELOPMENT
              </span>

              <h2>
                Building the
                <br />
                <span>logic behind</span>
                <br />
                applications.
              </h2>

              <p>
                I enjoy working on the server-side of applications,
                understanding API architecture, implementing
                authentication and managing application data.
              </p>

              <div className="skills-feature-tags">
                <span>JAVA</span>
                <span>SPRING BOOT</span>
                <span>REST APIs</span>
                <span>MYSQL</span>
              </div>
            </div>

            <div className="skills-feature-art" aria-hidden="true">
              <div className="skills-art-circle">
                <Code2 size={65} strokeWidth={1} />
              </div>
              <span className="skills-art-label">BACKEND / 001</span>
              <span className="skills-art-decoration">{"{ }"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILL CATEGORIES */}
      <section className="skills-categories">
        <div className="container">
          <div className="skills-section-heading">
            <div>
              <span className="skills-section-number">
                03 / TECHNOLOGY STACK
              </span>

              <h2>
                THE TOOLS
                <br />
                <span>OF MY TRADE.</span>
              </h2>
            </div>

            <p>
              Technologies I have explored through coursework,
              self-learning and hands-on development.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.article
                  className="skill-category"
                  key={group.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="skill-category-top">
                    <span>{group.number} / 04</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <h3>{group.title}</h3>

                  <p className="skill-category-description">
                    {group.description}
                  </p>

                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <div className="skill-item" key={skill.name}>
                        <span>{skill.name}</span>
                        <small>{skill.level}</small>
                      </div>
                    ))}
                  </div>

                  <ArrowUpRight
                    className="skill-category-arrow"
                    size={21}
                  />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING APPROACH */}
      <section className="skills-approach">
        <div className="container">
          <span className="skills-section-number">
            04 / HOW I APPROACH TECHNOLOGY
          </span>

          <div className="skills-approach-heading">
            <h2>
              ALWAYS
              <br />
              <span>IN PROGRESS.</span>
            </h2>

            <Layers3 size={45} strokeWidth={1} />
          </div>

          <div className="skills-principles">
            {principles.map((principle) => (
              <article
                className="skills-principle"
                key={principle.number}
              >
                <span>{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
                <ArrowUpRight size={20} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="skills-closing">
        <div className="container">
          <span className="skills-section-number">
            05 / THE NEXT CHAPTER
          </span>

          <h2>
            KNOWLEDGE
            <br />
            IN <span>ACTION.</span>
          </h2>

          <div className="skills-closing-bottom">
            <p>
              The best way to understand technology is to put it
              into practice. Explore the projects where I apply
              what I learn.
            </p>

     <Link to="/projects" className="skills-project-link">
  Explore My Projects
  <ArrowUpRight size={18} />
</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Skills;
