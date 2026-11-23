
import {
  ArrowUpRight,
  Code2,
  Terminal,
} from "lucide-react";

import { Link } from "react-router-dom";
import profileImage from "../assets/profile-transparent.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid-pattern"></div>

      <div className="hero-container container">

        {/* LEFT: INTRODUCTION */}

        <div className="hero-content">

          <div className="hero-topline">

           

            <span className="hero-edition">
              PORTFOLIO — 2026 / 2027
            </span>

          </div>

          <div className="hero-heading-area">

            <p className="hero-eyebrow">
              <span>01 / INTRODUCTION</span>
              <span>COMPUTER SCIENCE ENGINEERING</span>
            </p>

            <h1 className="hero-title">

              <span className="heading-line">
                ENGINEERING
              </span>

              <span className="heading-line heading-accent">
                BEYOND
              </span>

              <span className="heading-line">
                ORDINARY<span className="heading-period">.</span>
              </span>

            </h1>

            <div className="hero-description-wrap">

              <span className="description-mark"></span>

              <p className="hero-description">
                I turn complex problems into thoughtful software
                experiences. From engineering secure backend
                systems to building reliable applications, I'm
                driven by curiosity, precision, and the craft
                of making technology work better.
              </p>

            </div>

          </div>

          {/* HERO ACTIONS */}

          <div className="hero-actions">

            <Link
              to="/projects"
              className="hero-button-primary"
            >
              <span className="primary-button-icon">
                <ArrowUpRight size={17} />
              </span>

              <span>EXPLORE MY WORK</span>
            </Link>

            <Link
              to="/resume"
              className="hero-button-secondary"
            >
              <span className="resume-button-icon">
                <ArrowUpRight size={17} />
              </span>

              <span>VIEW MY RESUME</span>
            </Link>

          </div>

          {/* TECHNOLOGY STACK */}

          <div className="hero-tech-stack">

            <div className="tech-stack-heading">
              <Code2 size={15} />
              <span>TECHNOLOGIES & TOOLS I WORK WITH</span>
            </div>

            <div className="tech-stack-list">
              <span>JAVA</span>
              <span>SPRING BOOT</span>
              <span>SPRING SECURITY</span>
              <span>REST APIs</span>
              <span>JWT</span>
              <span>MYSQL</span>
              <span>REACT</span>
              <span>JAVASCRIPT</span>
              <span>GIT & GITHUB</span>
              <span>LINUX</span>
              <span>AWS FUNDAMENTALS</span>
              <span>DOCKER</span>
            </div>

          </div>

          {/* BOTTOM INFORMATION */}

          <div className="hero-bottom">

            <span>BASED IN TAMIL NADU, INDIA</span>

            <div className="hero-social-links">

              <a
                href="https://github.com/Lokeshwaran032-commits"
                target="_blank"
                rel="noreferrer"
                className="hero-social"
              >
                <span className="hero-github-label">GH</span>
                GITHUB
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/lokeshwaran-p-4828082a3/"
                target="_blank"
                rel="noreferrer"
                className="hero-social"
              >
                <span className="hero-linkedin-label">IN</span>
                LINKEDIN
                <ArrowUpRight size={13} />
              </a>

              <a
                href="mailto:lokeshwaran4032@gmail.com"
                className="hero-social"
              >
                <span className="hero-email-label">@</span>
                EMAIL
                <ArrowUpRight size={13} />
              </a>

            </div>

          </div>

        </div>

        {/* RIGHT: FLOATING EDITORIAL PORTRAIT */}

        <div className="hero-visual">

          <div className="portrait-index">
            <span>FIG. 01</span>
            <span>THE DEVELOPER</span>
          </div>

          <div className="hero-image-wrap">

            {/* ORANGE GEOMETRIC BACKDROP */}

            <div className="portrait-orange-shape"></div>

            {/* OVERSIZED INITIALS */}

            <div
              className="portrait-decoration"
              aria-hidden="true"
            >
              LP.
            </div>

            {/* PROFILE IMAGE */}

            <img
              src={profileImage}
              alt="Portrait of Lokeshwaran"
              className="hero-image"
            />

            {/* FLOATING LABEL */}

            <div className="portrait-floating-label">
              <span className="floating-number">01 /</span>
              <span className="floating-title">
                CREATIVE ENGINEER
              </span>
            </div>

            {/* EDITORIAL SIDE NOTE */}

            <span className="portrait-side-note">
              DESIGNING / BUILDING / EVOLVING
            </span>

          </div>

          {/* PORTRAIT CAPTION */}

          <div className="portrait-caption">

            <div>
              <span className="portrait-name">
                LOKESHWARAN P.
              </span>

              <span className="portrait-role">
                ASPIRING SOFTWARE ENGINEER
              </span>
            </div>

            <span className="portrait-year">
              2027
            </span>

          </div>

        </div>

      </div>

      {/* VERTICAL SIDE LABEL */}

      <div className="hero-side-label">
        SOFTWARE ENGINEERING — PERSONAL PORTFOLIO
      </div>

    </section>
  );
}

export default Hero;
