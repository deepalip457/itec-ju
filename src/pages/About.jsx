import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  Rocket,
  Sparkles,
} from "lucide-react";
import Reveal from "../components/Reveal";
export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-kicker">ABOUT ITEC / 01</span>
          <h1>
            Curiosity is where
            <br />
            <span className="gradient-text">everything begins.</span>
          </h1>
          <p>
            We believe education should help you do more than pass a test. It
            should help you discover what you can create.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container about-layout">
          <Reveal>
            <div className="about-art">
              <div className="about-art-ring ring-a" />
              <div className="about-art-ring ring-b" />
              <div className="about-art-center">
                <Sparkles size={48} />
                <strong>
                  LEARN
                  <br />
                  FORWARD
                </strong>
              </div>
              <span className="art-tag tag-a">Curiosity</span>
              <span className="art-tag tag-b">Creativity</span>
              <span className="art-tag tag-c">Capability</span>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <span className="section-kicker">OUR STORY</span>
            <h2>
              Make skills
              <br />
              <span className="gradient-text">your superpower.</span>
            </h2>
            <p className="body-copy">
              ITEC — Indo Tech Education Centre — is built around a simple idea:
              when people get the right guidance and opportunities to practise,
              they can turn their interests into meaningful skills.
            </p>
            <p className="body-copy">
              Our learning approach brings concepts closer to real-world use
              through practice, projects and consistent support.
            </p>
            <Link to="/courses" className="text-link">
              Explore learning paths <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">WHAT GUIDES US</span>
              <h2>
                Our learning
                <br />
                <span className="muted-heading">beliefs.</span>
              </h2>
            </div>
          </div>
          <div className="value-grid">
            <Reveal>
              <article>
                <Compass />
                <h3>Stay curious</h3>
                <p>Ask questions, explore new ideas and never stop learning.</p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article>
                <Rocket />
                <h3>Make it practical</h3>
                <p>Connect concepts to projects, practice and real outcomes.</p>
              </article>
            </Reveal>
            <Reveal delay={0.2}>
              <article>
                <HeartHandshake />
                <h3>Grow together</h3>
                <p>
                  Learn with guidance, encouragement and a supportive community.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-strip">
            <div>
              <span className="section-kicker">READY WHEN YOU ARE</span>
              <h2>
                Let's find your
                <br />
                <span className="gradient-text">next step.</span>
              </h2>
            </div>
            <Link to="/contact" className="button">
              Talk to ITEC <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
