import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  MessageCircle,
} from "lucide-react";
import { courses } from "../data/courses";

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((item) => item.slug === slug);

  if (!course)
    return (
      <section className="page-hero">
        <div className="container">
          <h1>Course not found</h1>
          <Link className="text-link" to="/courses">
            Back to courses <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    );

  const Icon = course.icon;
  const whatsappUrl = `https://wa.me/919116091147?text=${encodeURIComponent(
    `Hello ITEC, I'm interested in the ${course.title} program.`,
  )}`;

  return (
    <>
      <section className="page-hero course-detail-hero">
        <div className="container">
          <Link className="back-link" to="/courses">
            <ArrowLeft size={15} /> All courses
          </Link>
          <div className="course-detail-icon">
            <Icon size={28} />
          </div>
          <span className="section-kicker">
            {course.category.toUpperCase()} / ITEC LEARNING PATH
          </span>
          <h1>{course.title}</h1>
          <p>{course.overview}</p>
          <div className="detail-meta">
            <span>
              <Clock3 size={16} /> {course.duration}
            </span>
            <span>{course.level}</span>
          </div>
          <div className="course-detail-actions">
            <Link
              to={`/contact?course=${encodeURIComponent(course.title)}`}
              className="button"
            >
              Enquire about this course <ArrowUpRight size={17} />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-ghost"
            >
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section course-detail-section">
        <div className="container">
          <div className="course-overview-grid">
            <article className="detail-panel">
              <span className="section-kicker">COURSE OVERVIEW</span>
              <h2>Learn by making.</h2>
              <p>{course.description}</p>
              <div className="detail-duration">
                <Clock3 size={18} />
                <span>
                  Course duration
                  <strong>{course.duration}</strong>
                </span>
              </div>
            </article>
            <article className="detail-panel">
              <span className="section-kicker">WHAT YOU'LL LEARN</span>
              <h2>Skills to take further.</h2>
              <ul className="detail-check-list">
                {course.skills.map((skill) => (
                  <li key={skill}>
                    <CheckCircle2 size={18} />
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="course-detail-grid">
            <article className="detail-panel">
              <span className="section-kicker">SOFTWARE & TOOLS</span>
              <h3>Tools you'll explore</h3>
              <ul className="detail-simple-list">
                {course.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
            <article className="detail-panel">
              <span className="section-kicker">PRACTICAL WORK</span>
              <h3>Projects to practise with</h3>
              <ul className="detail-simple-list">
                {course.projects.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
            </article>
            <article className="detail-panel career-panel">
              <span className="section-kicker">CAREER PATHWAYS</span>
              <h3>Where these skills can lead</h3>
              <ul className="detail-simple-list">
                {course.careers.map((career) => (
                  <li key={career}>{career}</li>
                ))}
              </ul>
              <p className="career-note">
                Career paths depend on your experience, portfolio and continued
                learning.
              </p>
            </article>
          </div>

          <div className="course-detail-cta">
            <div>
              <span className="section-kicker">TAKE THE NEXT STEP</span>
              <h2>Ready to get started?</h2>
              <p>
                Ask us about the course, current batch schedule and admission
                process.
              </p>
            </div>
            <Link
              to={`/contact?course=${encodeURIComponent(course.title)}`}
              className="button"
            >
              Enquire Now <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
