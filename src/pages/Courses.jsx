import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Lightbulb,
  Search,
  Target,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import Reveal from "../components/Reveal";
import { courses } from "../data/courses";

const learningBenefits = [
  {
    icon: Target,
    title: "Career-focused skills",
    description:
      "Explore practical skills that connect your learning with real-world work.",
  },
  {
    icon: Lightbulb,
    title: "Learn by doing",
    description:
      "Build understanding through guided practice and course-related projects.",
  },
  {
    icon: UsersRound,
    title: "Support that matters",
    description:
      "Get guidance as you choose a program and plan your learning journey.",
  },
];

const faqs = [
  {
    question: "Do I need prior experience to join a course?",
    answer:
      "Many programs are beginner friendly. Contact ITEC to discuss the starting level and any prerequisites for your chosen course.",
  },
  {
    question: "How long does a course take?",
    answer:
      "Duration depends on the program and current batch schedule. Enquire with ITEC for the latest course timing and duration.",
  },
  {
    question: "Will I work on practical projects?",
    answer:
      "Each course page lists examples of practical work. Ask the team about project format and live-project availability for the current batch.",
  },
  {
    question: "How can I ask about admission?",
    answer:
      "Use an Enquire Now button to open the contact form with your selected course, or contact ITEC to discuss admissions and batch details.",
  },
];

export default function Courses() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(courses.map((c) => c.category))];
  const filtered = useMemo(
    () =>
      courses.filter(
        (c) =>
          (category === "All" || c.category === category) &&
          `${c.title} ${c.category} ${c.description} ${c.skills.join(" ")} ${c.tools.join(" ")}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [category, query],
  );
  const careerGroups = ["Design", "Data", "Business", "Technology"].map(
    (group) => ({
      category: group,
      careers: [
        ...new Set(
          courses
            .filter((course) => course.category === group)
            .flatMap((course) => course.careers),
        ),
      ].slice(0, 3),
    }),
  );

  return (
    <>
      <section className="page-hero courses-hero">
        <div className="container">
          <span className="section-kicker">OUR PROGRAMS / 02</span>
          <h1>
            Explore Our
            <br />
            <span className="gradient-text">Professional Courses</span>
          </h1>
          <p>
            Learn in-demand digital skills, gain practical experience and build
            a successful career with Indo Tech Edu Centre.
          </p>
        </div>
      </section>
      <section className="section courses-page">
        <div className="container">
          <div className="course-tools">
            <label className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses..."
                aria-label="Search courses"
              />
            </label>
            <div className="filter-pills">
              {categories.map((c) => (
                <button
                  key={c}
                  className={
                    category === c ? "filter-pill active" : "filter-pill"
                  }
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          {filtered.length ? (
            <div className="course-grid">
              {filtered.map((course, i) => (
                <Reveal key={course.slug} delay={i * 0.04}>
                  <CourseCard course={course} index={i} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No courses match that search. Try another keyword or category.
            </div>
          )}
          <div className="courses-cta">
            <div>
              <span className="section-kicker">YOUR NEXT STEP STARTS HERE</span>
              <h2>Ready to Upgrade Your Skills?</h2>
              <p>
                Choose your career-focused program and start learning practical
                skills with ITEC.
              </p>
            </div>
            <div className="courses-cta-actions">
              <Link to="/contact" className="button">
                Enquire Now <ArrowUpRight size={17} />
              </Link>
              <Link to="/contact" className="button button-ghost">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section why-itec-section">
        <div className="container">
          <div className="additional-section-heading">
            <span className="section-kicker">WHY LEARN WITH ITEC?</span>
            <h2>Skills that move you forward.</h2>
            <p>
              Choose a focused learning path and build confidence one practical
              skill at a time.
            </p>
          </div>
          <div className="learning-benefit-grid">
            {learningBenefits.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <article className="learning-benefit-card">
                  <span className="learning-benefit-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section practical-section">
        <div className="container practical-grid">
          <Reveal>
            <div className="practical-visual" aria-hidden="true">
              <div className="practical-visual-orbit" />
              <div className="practical-visual-card">
                <Lightbulb size={32} />
                <strong>Learn it.<br />Make it.</strong>
              </div>
              <span className="practical-visual-tag">PRACTICE + PROJECTS</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="practical-copy">
              <span className="section-kicker">PRACTICAL TRAINING & LIVE PROJECTS</span>
              <h2>Turn new skills into work you can show.</h2>
              <p>
                Practise course concepts through guided exercises and project
                work designed around each learning path. Ask us about live
                project opportunities and the format available in the current
                batch.
              </p>
              <Link to="/contact" className="text-link">
                Ask about practical training <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section career-section">
        <div className="container">
          <div className="additional-section-heading">
            <span className="section-kicker">CAREER OPPORTUNITIES</span>
            <h2>Put your skills to work.</h2>
            <p>
              Explore example roles connected to the skills covered in our
              programs. Career paths vary with experience and portfolio.
            </p>
          </div>
          <div className="career-opportunity-grid">
            {careerGroups.map(({ category: group, careers: roles }, i) => (
              <Reveal key={group} delay={i * 0.06}>
                <article className="career-opportunity-card">
                  <span className="career-opportunity-icon">
                    <BriefcaseBusiness size={20} />
                  </span>
                  <span className="course-category">{group}</span>
                  <ul>
                    {roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <div className="additional-section-heading">
            <span className="section-kicker">FREQUENTLY ASKED QUESTIONS</span>
            <h2>Good questions. Clear answers.</h2>
            <p>
              Need details about a program, schedule or admissions? We’re happy
              to help.
            </p>
            <Link to="/contact" className="text-link">
              Contact ITEC <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section admission-section">
        <div className="container">
          <div className="admission-card">
            <div>
              <span className="section-kicker">CONTACT & ADMISSION ENQUIRY</span>
              <h2>Take the first step with ITEC.</h2>
              <p>
                Tell us what you want to learn. We’ll help you explore course
                details, current batches and the admission process.
              </p>
            </div>
            <Link to="/contact" className="button">
              Start an enquiry <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
