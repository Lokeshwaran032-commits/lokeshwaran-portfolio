
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  GraduationCap,
  MapPin,
  Terminal,
  Target,
  Lightbulb,
} from "lucide-react";

import "./About.css";
import SEO from "../components/SEO";
const journey = [
  {
    number: "01",
    title: "The Foundation",
    description:
      "My journey began with Computer Science Engineering, where I developed an interest in programming, logical thinking and understanding how software works.",
  },
  {
    number: "02",
    title: "The Exploration",
    description:
      "I started exploring Java, object-oriented programming, databases and web technologies, gradually discovering my interest in backend development.",
  },
  {
    number: "03",
    title: "The Building Phase",
    description:
      "I began building practical projects using Spring Boot, MySQL and REST APIs, applying what I learned to solve real development problems.",
  },
  {
    number: "04",
    title: "The Direction",
    description:
      "Today, I am focused on strengthening my software engineering fundamentals and building secure, reliable and scalable applications.",
  },
];

const interests = [
  "Backend Development",
  "Java & Spring Boot",
  "REST API Engineering",
  "Database Design",
  "Cloud Fundamentals",
  "Problem Solving",
];

function About() {
  return (
    <main className="about-page">
      {/* INTRODUCTION */}

      <section className="about-hero">
        <div className="container">
          <div className="about-topline">
            <span>ABOUT ME / 001</span>
            <span>GET TO KNOW THE DEVELOPER</span>
          </div>

          <div className="about-hero-grid">
            <div className="about-heading">
              <motion.span
                className="about-eyebrow"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                A LITTLE INTRODUCTION
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                THE PERSON
                <br />
                BEHIND THE
                <br />
                <span>CODE.</span>
              </motion.h1>

              <div className="about-heading-bottom">
                <span>LOKESHWARAN P.</span>
                <ArrowDownRight size={25} />
              </div>
            </div>

            <motion.div
              className="about-intro"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="about-section-number">01 / INTRODUCTION</span>

              <p className="about-intro-main">
                I'm a Computer Science Engineering student with a strong
                interest in building software that is useful, reliable and
                thoughtfully engineered.
              </p>

              <p className="about-intro-secondary">
                I enjoy working with Java, Spring Boot and backend
                technologies. My focus is on understanding how systems work,
                writing better code and continuously improving as a software
                engineer.
              </p>

              <div className="about-location">
                <MapPin size={16} />
                <span>TAMIL NADU, INDIA</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PERSONAL PROFILE */}

      <section className="about-profile">
        <div className="container">
          <div className="about-profile-grid">
            <div className="about-profile-label">
              <span className="about-section-number">02 / PROFILE</span>
              <span className="about-profile-vertical">
                A CONTINUOUSLY EVOLVING ENGINEER
              </span>
            </div>

            <div className="about-profile-content">
              <span className="about-small-label">WHO I AM</span>

              <h2>
                Curious by nature.
                <br />
                <span>Engineer by ambition.</span>
              </h2>

              <p>
                I am currently pursuing my Bachelor of Engineering in
                Computer Science and Engineering at University College of
                Engineering, Arni.
              </p>

              <p>
                I believe good software engineering is more than just writing
                code. It involves understanding problems, designing practical
                solutions, learning from mistakes and paying attention to
                details.
              </p>

              <p>
                I am especially interested in backend engineering, application
                security and building systems that can handle real-world
                requirements.
              </p>

              <div className="about-profile-meta">
                <div>
                  <span>DEGREE</span>
                  <strong>B.E. COMPUTER SCIENCE</strong>
                </div>
                <div>
                  <span>GRADUATION</span>
                  <strong>2027</strong>
                </div>
                <div>
                  <span>FOCUS</span>
                  <strong>SOFTWARE ENGINEERING</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY */}

      <section className="about-journey">
        <div className="container">
          <div className="about-section-heading">
            <div>
              <span className="about-section-number">03 / MY JOURNEY</span>
              <h2>
                HOW I GOT
                <br />
                <span>HERE.</span>
              </h2>
            </div>

            <p>
              Every project, every challenge and every new concept has been
              part of my growth as an aspiring software engineer.
            </p>
          </div>

          <div className="journey-list">
            {journey.map((item, index) => (
              <motion.article
                className="journey-item"
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="journey-number">{item.number}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <ArrowUpRight className="journey-arrow" size={22} />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT I DO */}

      <section className="about-interests">
        <div className="container">
          <div className="about-interests-grid">
            <div className="about-interests-heading">
              <span className="about-section-number">04 / WHAT DRIVES ME</span>
              <h2>
                AREAS
                <br />
                I <span>EXPLORE.</span>
              </h2>
              <p>
                Technologies and engineering areas I enjoy learning,
                practising and building with.
              </p>
            </div>

            <div className="about-interest-list">
              {interests.map((interest, index) => (
                <div className="about-interest-item" key={interest}>
                  <span>0{index + 1}</span>
                  <strong>{interest}</strong>
                  <ArrowUpRight size={19} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL APPROACH */}

      <section className="about-approach">
        <div className="container">
          <span className="about-section-number">05 / MY APPROACH</span>

          <h2>
            LEARN.
            <span>BUILD.</span>
            <br />
            IMPROVE.
          </h2>

          <div className="about-approach-grid">
            <div>
              <Code2 size={24} />
              <h3>Build with purpose</h3>
              <p>
                I enjoy turning concepts into working applications and
                understanding the engineering behind them.
              </p>
            </div>

            <div>
              <Lightbulb size={24} />
              <h3>Stay curious</h3>
              <p>
                I believe consistent learning and asking better questions
                are important parts of becoming a better engineer.
              </p>
            </div>

            <div>
              <Target size={24} />
              <h3>Think practically</h3>
              <p>
                I focus on understanding problems and developing solutions
                that are clear, useful and maintainable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}

      <section className="about-closing">
        <div className="container">
          <span className="about-section-number">06 / WHAT'S NEXT</span>

          <h2>
            STILL
            <br />
            <span>EVOLVING.</span>
          </h2>

          <div className="about-closing-bottom">
            <p>
              I'm just getting started. There's more to learn, more to build
              and more problems to solve.
            </p>

            <a href="/projects" className="about-closing-link">
              EXPLORE MY WORK
              <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </section>
      <SEO
  title="About"
  description="Learn about Lokeshwaran P., a computer science engineering student passionate about backend development, Java and software engineering."
/>
    </main>
  );
}

export default About;
