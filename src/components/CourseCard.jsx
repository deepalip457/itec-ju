import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, MessageCircle } from "lucide-react";

export default function CourseCard({ course, index = 0 }) {
  const Icon = course.icon;
  const whatsappUrl = `https://wa.me/919116091147?text=${encodeURIComponent(
    `Hello ITEC, I'm interested in the ${course.title} program.`,
  )}`;

  return (
    <article
      className={`course-card course-card--${course.color}`}
      style={{ "--card-index": index }}
    >
      <div className={`course-art course-art--${course.color}`} aria-hidden="true">
        <span className="course-art-orbit" />
        <span className="course-art-label">{course.artLabel}</span>
        <span className="course-art-icon">
          <Icon size={36} strokeWidth={1.6} />
        </span>
      </div>
      <div className="course-card-content">
        <span className="course-category">{course.category}</span>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-card-meta">
          <span className="course-duration" title={course.duration}>
            <Clock3 size={13} /> Duration: enquire
          </span>
          <span className="course-level">{course.level}</span>
        </div>
        <ul className="course-skills" aria-label={`${course.title} skills covered`}>
          {course.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <div className="course-actions">
          <Link to={`/courses/${course.slug}`} className="course-action course-action-primary">
            Explore Course <ArrowUpRight size={16} />
          </Link>
          <Link
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            className="course-action course-action-secondary"
          >
            Enquire Now
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="course-whatsapp"
            aria-label={`Enquire about ${course.title} on WhatsApp`}
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
