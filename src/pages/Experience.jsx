
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Cloud,
  Terminal,
  Network,
  ShieldCheck,
} from "lucide-react";

import "./Experience.css";
import SEO from "../components/SEO";

/* =========================================
   EXPERIENCE DATA
========================================= */

const experience = {
  role: "Cloud Computing Intern",
  company: "Eagle-HiTech Softclou Pvt. Ltd.",
  location: "Kodambakkam, Chennai",
  duration: "June 2026 — July 2026",
  type: "On-site Internship",

  description:
    "Completed a one-month internship focused on cloud computing fundamentals, networking, virtualization and Linux. Gained introductory hands-on exposure to cloud technologies and practical technical workflows.",

  responsibilities: [
    "Explored cloud computing concepts, service models and deployment fundamentals.",
    "Learned computer networking concepts and their role in cloud infrastructure.",
    "Worked with Linux basics and command-line operations.",
    "Studied virtualization and its use in cloud environments.",
    "Practised technical documentation and structured problem-solving.",
  ],

  technologies: [
    "Cloud Computing",
    "Linux Fundamentals",
    "Computer Networks",
    "Virtualization",
    "Problem Solving",
    "Technical Documentation",
  ],
};

/* =========================================
   LEARNING AREAS
========================================= */

const learningAreas = [
  {
    icon: Cloud,
    number: "01",
    title: "Cloud Fundamentals",
    description:
      "Understanding cloud concepts and infrastructure basics.",
  },
  {
    icon: Terminal,
    number: "02",
    title: "Linux & CLI",
    description:
      "Learning command-line operations and Linux fundamentals.",
  },
  {
    icon: Network,
    number: "03",
    title: "Networking",
    description:
      "Exploring network concepts behind cloud environments.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Practical Learning",
    description:
      "Building problem-solving and technical documentation habits.",
  },
];

/* =========================================
   EXPERIENCE PAGE
========================================= */

function Experience() {
  return (
    <main className="experience-page">

      {/* HERO */}
      <section className="experience-hero">
        <div className="container">
          <motion.div
            className="experience-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              EXPERIENCE / 01
            </span>

            <h1>
              LEARNING
              <br />
              <span>BEYOND</span> THE
              <br />
              CLASSROOM.
            </h1>

            <p className="experience-intro">
              My first step into the professional world of
              technology — learning how cloud computing and
              infrastructure work beyond the classroom.
            </p>
          </motion.div>

          <div className="experience-hero-bottom">
            <span>PROFESSIONAL JOURNEY</span>
            <span>2026 — PRESENT</span>
          </div>
        </div>
      </section>
<SEO
  title="Experience"
  description="Explore Lokeshwaran P.'s cloud computing internship experience at Eagle-HiTech Softclou, including Linux, networking, virtualization and cloud fundamentals."
/>
      {/* INTERNSHIP */}
      <section className="experience-main section-padding">
        <div className="container">
          <div className="experience-section-heading">
            <span className="section-label">
              01 / INTERNSHIP
            </span>

            <h2>
              Where it <span>started.</span>
            </h2>
          </div>

          <motion.article
            className="experience-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="experience-card-top">
              <div className="experience-icon">
                <BriefcaseBusiness size={25} />
              </div>

              <span className="experience-index">
                EXP. 001
              </span>
            </div>

            <div className="experience-card-content">
              <span className="experience-type">
                {experience.type}
              </span>

              <h3>{experience.role}</h3>

              <h4>{experience.company}</h4>

              <div className="experience-meta">
                <span>
                  <CalendarDays size={15} />
                  {experience.duration}
                </span>

                <span>
                  <MapPin size={15} />
                  {experience.location}
                </span>
              </div>

              <p className="experience-description">
                {experience.description}
              </p>

              {/* RESPONSIBILITIES AND EXPOSURE */}
              <div className="experience-details">
                <div>
                  <h5>WHAT I WORKED ON</h5>

                  <ul>
                    {experience.responsibilities.map(
                      (item, index) => (
                        <li key={index}>{item}</li>
                      )
                    )}
                  </ul>
                </div>

                <div className="experience-tech">
                  <h5>AREAS OF EXPOSURE</h5>

                  <div className="experience-tags">
                    {experience.technologies.map(
                      (technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* LEARNING AREAS */}
      <section className="experience-learning section-padding">
        <div className="container">
          <div className="experience-section-heading">
            <span className="section-label">
              02 / TAKEAWAYS
            </span>

            <h2>
              What I <span>explored.</span>
            </h2>

            <p>
              A foundation built through exposure to core
              cloud and infrastructure concepts.
            </p>
          </div>

          <div className="learning-grid">
            {learningAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.div
                  className="learning-card"
                  key={area.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                >
                  <div className="learning-card-top">
                    <span>{area.number}</span>
                    <Icon size={23} />
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="experience-closing">
        <div className="container">
          <span className="section-label">
            THE JOURNEY CONTINUES
          </span>

          <h2>
            Every experience
            <br />
            <span>adds perspective.</span>
          </h2>

          <a
            href="/projects"
            className="experience-next-link"
          >
            EXPLORE MY PROJECTS
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

    </main>
  );
}

export default Experience;
