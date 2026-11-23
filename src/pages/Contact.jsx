
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import "./Contact.css";
import SEO from "../components/SEO";

const contactLinks = [
  {
    label: "EMAIL",
    value: "lokeshwaran4032@gmail.com",
    href: "mailto:lokeshwaran4032@gmail.com",
    description: "For opportunities, projects and professional enquiries.",
    marker: "01",
  },
  {
    label: "LINKEDIN",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/lokeshwaran-p-4828082a3/",
    description: "Let's connect and grow our professional network.",
    marker: "02",
  },
  {
    label: "GITHUB",
    value: "Explore my repositories",
    href: "https://github.com/Lokeshwaran032-commits",
    description: "Take a look at what I've been building.",
    marker: "03",
  },
];

function Contact() {
  return (
    <main className="contact-page">
        <SEO
  title="Contact"
  description="Contact Lokeshwaran P. for software engineering opportunities, backend development discussions and professional collaborations."
/>
      {/* HERO */}
      <section className="contact-hero">
        <div className="container">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              <span>LET'S START A CONVERSATION</span>
            </div>

            <h1>
              Have something
              <br />
              <span>in mind?</span>
              <br />
              Let's talk.
            </h1>

            <div className="contact-hero-bottom">
              <p>
                I'm interested in software engineering opportunities,
                meaningful projects and conversations with people who
                enjoy building useful things.
              </p>

              <div className="contact-location">
                <MapPin size={17} />
                <span>THIRUVANNAMALAI, INDIA</span>
              </div>
            </div>
          </motion.div>

          <div className="contact-hero-index">
            <span>CONTACT</span>
            <span>04 / CONNECT</span>
          </div>
        </div>
      </section>

      {/* CONTACT LINKS */}
      <section className="contact-options">
        <div className="container">
          <div className="contact-section-heading">
            <div>
              <span className="section-label">GET IN TOUCH</span>
              <h2>
                Find the right
                <br />
                <span>way to reach me.</span>
              </h2>
            </div>

            <p>
              Whether you have an opportunity, an idea or simply want
              to connect, I'd be happy to hear from you.
            </p>
          </div>

          <div className="contact-links-list">
            {contactLinks.map((item, index) => (
              <motion.a
                key={item.marker}
                href={item.href}
                target={item.label === "EMAIL" ? undefined : "_blank"}
                rel={item.label === "EMAIL" ? undefined : "noreferrer"}
                className="contact-link-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="contact-link-number">{item.marker}</span>

                <div className="contact-link-main">
                  <span className="contact-link-label">{item.label}</span>
                  <h3>{item.value}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="contact-link-arrow">
                  <ArrowUpRight size={23} />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="contact-closing">
        <div className="container">
          <div className="contact-closing-inner">
            <div className="contact-closing-label">
              <Mail size={17} />
              <span>YOUR NEXT MESSAGE STARTS HERE</span>
            </div>

            <h2>
              Good things
              <br />
              start with a
              <span> conversation.</span>
            </h2>

            <a
              href="mailto:lokeshwaran4032@gmail.com"
              className="contact-email-button"
            >
              SEND ME AN EMAIL
              <ArrowUpRight size={19} />
            </a>

            <span className="contact-closing-note">
              ALWAYS OPEN TO MEANINGFUL CONNECTIONS.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
