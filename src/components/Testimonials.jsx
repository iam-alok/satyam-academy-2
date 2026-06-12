import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

const testimonials = [
  ['Aarav Sharma', 'DCA Student', 'The computer lab practice and simple explanations helped me become confident with office tools and basics.'],
  ['Priya Verma', 'UPSC Aspirant', 'The classes are disciplined and the faculty keeps preparation realistic. I finally got a routine I could follow.'],
  ['Rohit Patel', 'Tally GST', 'Tally sessions were practical from day one. The billing and GST practice made everything click.'],
  ['Nisha Sahu', 'Java Student', 'Coding felt difficult before, but the step-by-step approach made Java and OOP much easier.'],
  ['Kunal Mehta', 'Railway Batch', 'Mock tests, doubt sessions, and consistent practice helped me improve my speed for Railway preparation.'],
  ['Sneha Khan', 'Skill Course', 'The communication course made interviews feel less scary. The faculty is patient and motivating.'],
];

export default function Testimonials() {
  return (
    <section className="section-band testimonial-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Student voices</p>
          <h2 className="section-title">Confidence sounds different after the right guidance.</h2>
        </div>
        <Swiper
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          autoplay={{ delay: 2600, disableOnInteraction: false }}
          modules={[EffectCoverflow, Autoplay]}
          coverflowEffect={{ rotate: 22, stretch: 0, depth: 120, modifier: 1, slideShadows: false }}
          breakpoints={{
            0: { slidesPerView: 1 },
            760: { slidesPerView: 2 },
            1080: { slidesPerView: 3 },
          }}
        >
          {testimonials.map(([name, role, text]) => (
            <SwiperSlide key={name}>
              <article className="glass-panel testimonial-card">
                <div className="stars">★★★★★</div>
                <p>{text}</p>
                <h3>{name}</h3>
                <span>{role}</span>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
