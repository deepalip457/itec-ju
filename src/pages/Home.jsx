import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Lightbulb,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import Scene3D from "../components/Scene3D";
import Reveal from "../components/Reveal";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";

const benefits = [
  {
    icon: BrainCircuit,
    title: "Learn by doing",
    text: "Build confidence through hands-on practice and guided projects.",
  },
  {
    icon: Target,
    title: "Career-focused skills",
    text: "Focus on practical skills that connect learning with real work.",
  },
  {
    icon: Users,
    title: "Support that matters",
    text: "Get guidance, feedback and a learning community around you.",
  },
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Learn skills.
              <br />
              <span className="gradient-text">Build your</span>
              <br />
              own future<span className="hero-period">.</span>
            </motion.h1>
            <motion.p
              className="hero-lead"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              Turn curiosity into capability with practical technology, creative
              and career-focused learning at ITEC.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Link to="/courses" className="button">
                Explore courses <ArrowUpRight size={18} />
              </Link>
              <Link to="/about" className="button button-ghost">
                Discover ITEC <ArrowRight size={17} />
              </Link>
            </motion.div>
            <div className="hero-proof">
              <div className="proof-avatars">
                <span>✦</span>
                <span>✳</span>
                <span>◈</span>
              </div>
              <div>
                <strong>Make learning count.</strong>
                <small>Practice • Create • Grow</small>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <Scene3D />
            <div className="floating-chip chip-one">
              <Sparkles size={15} /> Create something real
            </div>
            <div className="floating-chip chip-two">
              <span className="chip-pulse" /> Skills in motion
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </div>
        <a className="scroll-cue" href="#discover">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="ticker" aria-label="Learning areas">
        <div className="ticker-track">
          {[
            "TECHNOLOGY",
            "CREATIVITY",
            "DIGITAL SKILLS",
            "REAL PROJECTS",
            "CAREER GROWTH",
            "TECHNOLOGY",
            "CREATIVITY",
            "DIGITAL SKILLS",
            "REAL PROJECTS",
            "CAREER GROWTH",
          ].map((x, i) => (
            <span key={i}>
              {x}
              <i>✳</i>
            </span>
          ))}
        </div>
      </section>

      <section className="section section-intro" id="discover">
        <div className="container intro-grid">
          <Reveal>
            <span className="section-kicker">01 / THE ITEC APPROACH</span>
            <h2>
              Education that moves
              <br />
              with <span className="gradient-text">the real world.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="intro-text">
              The future belongs to people who keep learning, experimenting and
              creating. At ITEC, we make room for all three — with approachable
              teaching and practical skill-building.
            </p>
            <Link to="/about" className="text-link">
              Get to know us <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container">
          <div className="section-heading">
            <Reveal>
              <span className="section-kicker">02 / WHY LEARN WITH US</span>
              <h2>
                More than lessons.
                <br />
                <span className="muted-heading">A launchpad.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p>Build a strong foundation, then put your knowledge to work.</p>
            </Reveal>
          </div>
          <div className="benefit-grid">
            {benefits.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal delay={i * 0.1} key={item.title}>
                  <div className="benefit-card">
                    <span className="benefit-icon">
                      <Icon size={23} />
                    </span>
                    <span className="benefit-number">0{i + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section courses-section">
        <div className="container">
          <div className="section-heading">
            <Reveal>
              <span className="section-kicker">03 / FIND YOUR DIRECTION</span>
              <h2>
                Skills for your
                <br />
                <span className="gradient-text">next big thing.</span>
              </h2>
            </Reveal>
            <Reveal>
              <p>
                Explore practical learning paths designed to help you start,
                sharpen or switch your skills.
              </p>
              <Link to="/courses" className="button">
                View All Courses <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="course-grid">
            {courses.slice(0, 4).map((course, i) => (
              <Reveal delay={i * 0.08} key={course.slug}>
                <CourseCard course={course} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section statement-section">
        <div className="container">
          <Reveal>
            <div className="statement-card">
              <div className="statement-orb">
                <Lightbulb size={34} />
              </div>
              <span className="section-kicker">YOUR IDEAS DESERVE ACTION</span>
              <h2>
                Don't just imagine
                <br />
                what's possible.{" "}
                <span className="gradient-text">Build it.</span>
              </h2>
              <p>
                Start with one skill. Keep showing up. See where it takes you.
              </p>
              <Link to="/contact" className="button">
                Start a conversation <ArrowUpRight size={18} />
              </Link>
              <div className="statement-spark">✳</div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
