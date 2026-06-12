import { Link } from 'react-scroll';

const quickLinks = [
  ['home', 'Home'],
  ['about', 'About'],
  ['courses', 'Courses'],
  ['why-us', 'Why Us'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
];

const footerCourses = ['DCA', 'PGDCA', 'C++', 'Java', 'Tally GST', 'Railway', 'SSC', 'UPSC'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-border" />
      <div className="section-shell footer-grid">
        <div>
          <h2 className="footer-logo">Satyam <span>Academy</span></h2>
          <p>
            Premium computer education, government coaching, and skill development for ambitious
            learners in India.
          </p>
          <div className="socials">
            <a href="#contact" aria-label="Facebook">f</a>
            <a href="#contact" aria-label="Instagram">◎</a>
            <a href="#contact" aria-label="YouTube">▶</a>
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          {quickLinks.map(([target, label]) => (
            <Link key={target} to={target} smooth duration={650} offset={-80}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Courses</h3>
          {footerCourses.map((course) => (
            <a href="#courses" key={course}>
              {course}
            </a>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <a href="tel:09300840552">093008 40552</a>
          <a href="https://wa.me/917000472701" target="_blank" rel="noreferrer">
            +91 7000472701
          </a>
          <span>Satyam Academy</span>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Satyam Academy. All rights reserved.</p>
    </footer>
  );
}
