const courses = [
  'Basic Computers',
  'DCA',
  'PGDCA',
  'Computer Science',
  'C++',
  'Java',
  'Tally GST',
  'PG Diploma in HRM',
  'Certificate Courses',
  'Railway RRB',
  'SSC',
  'UPSC',
  'MPSC',
  'Vyapam',
  'Language Courses',
  'Skilled Trade Courses',
];

export default function Marquee() {
  const line = courses.map((course) => `${course} ✦`).join(' ');
  return (
    <div className="marquee" aria-label="Available courses">
      <div className="marquee-track">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}
