import { motion } from 'framer-motion';

const images = [
  ['Computer Lab', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400'],
  ['Focused Classroom', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400'],
  ['Academic Coaching', 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400'],
  ['Study Discipline', 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400'],
  ['Modern Learning', 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400'],
  ['Skill Workshop', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400'],
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-band gallery-section">
      <div className="section-shell">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title">A visual rhythm of learning, practice, and progress.</h2>
          </div>
          <p>
            Computer education works best when students can see, practice, ask, repeat, and grow
            inside a focused environment.
          </p>
        </div>
        <motion.div className="masonry" layout>
          {images.map(([title, url], index) => (
            <motion.figure
              className={`gallery-item gallery-item-${index + 1}`}
              key={title}
              layoutId={title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <img src={url} alt={title} loading="lazy" />
              <figcaption>{title}</figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
