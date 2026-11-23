
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Code2,
  Target,
} from "lucide-react";

import "./Education.css";
import SEO from "../components/SEO";

const education = {
  degree: "Bachelor of Engineering",
  specialization: "Computer Science and Engineering",
  institution: "University College of Engineering, Arni",
  university: "Anna University",
  duration: "2023 — 2027",
  status: "Currently Pursuing",
  location: "Arni, Tamil Nadu, India",
  cgpa: "7.70 / 10.00",
};

const focusAreas = [
  {
    icon: Code2,
    number: "01",
    title: "Programming",
    description:
      "Building a strong foundation in Java, object-oriented programming and problem solving.",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Computer Science",
    description:
      "Exploring core concepts including databases, computer networks and software engineering.",
  },
  {
    icon: Target,
    number: "03",
    title: "Career Direction",
    description:
      "Developing practical skills with a focus on backend engineering and software development.",
  },
];

function Education() {
  return (
    <main className="education-page">
      <SEO
  title="Education"
  description="Learn about Lokeshwaran P.'s Computer Science and Engineering degree at University College of Engineering, Arni, and academic interests."
/>

      {/* HERO */}
      <section className="education-hero">
        <div className="container">
          <motion.div
            className="education-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              EDUCATION / 01
            </span>

            <h1>
              BUILT ON
              <br />
              <span>KNOWLEDGE.</span>
              <br />
              DRIVEN BY
              <br />
              CURIOSITY.
            </h1>

            <p className="education-intro">
              My academic journey is where my interest in
              technology became a direction — building the
              fundamentals to become a better software engineer.
            </p>
          </motion.div>

          <div className="education-hero-bottom">
            <span>ACADEMIC JOURNEY</span>
            <span>2023 — 2027</span>
          </div>
        </div>
      </section>

      {/* DEGREE */}
      <section className="education-main section-padding">
        <div className="container">
          <div className="education-section-heading">
            <span className="section-label">
              01 / QUALIFICATION
            </span>

            <h2>
              The foundation
              <br />
              <span>of my journey.</span>
            </h2>
          </div>

          <motion.article
            className="education-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="education-card-top">
              <div className="education-icon">
                <GraduationCap size={27} />
              </div>

              <span className="education-index">
                DEGREE / 001
              </span>
            </div>

            <span className="education-status">
              {education.status}
            </span>

            <h3>{education.degree}</h3>

            <h4>{education.specialization}</h4>

            <div className="education-institution">
              <span>{education.institution}</span>
              <span>{education.university}</span>
            </div>

            <div className="education-meta">
              <span>
                <CalendarDays size={16} />
                {education.duration}
              </span>

              <span>
                <MapPin size={16} />
                {education.location}
              </span>

              <span className="education-cgpa">
                <GraduationCap size={16} />
                CGPA: {education.cgpa}
              </span>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ACADEMIC FOCUS */}
      <section className="education-focus section-padding">
        <div className="container">
          <div className="education-section-heading">
            <span className="section-label">
              02 / ACADEMIC FOCUS
            </span>

            <h2>
              Learning with
              <br />
              <span>direction.</span>
            </h2>

            <p>
              Beyond earning a degree, I focus on understanding
              computer science fundamentals and applying them
              through practical development.
            </p>
          </div>

          <div className="education-focus-grid">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.article
                  className="education-focus-card"
                  key={area.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                >
                  <div className="education-focus-top">
                    <span>{area.number}</span>
                    <Icon size={23} />
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="education-closing">
        <div className="container">
          <span className="section-label">
            ALWAYS IN PROGRESS
          </span>

          <h2>
            A degree is a
            <br />
            <span>beginning, not a finish line.</span>
          </h2>

          <a
            href="/projects"
            className="education-project-link"
          >
            EXPLORE MY PROJECTS
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

    </main>
  );
}

export default Education;
