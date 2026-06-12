import { useState } from 'react';
import toast from 'react-hot-toast';
import { createWhatsAppUrl } from '../utils/whatsapp.js';
import { allCourses } from './ITCourses.jsx';

const initialForm = {
  name: '',
  age: '',
  email: '',
  phone: '',
  address: '',
  course: '',
  batch: '',
  message: '',
};

const requiredFields = ['name', 'age', 'email', 'phone', 'address', 'course', 'batch'];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: false }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    requiredFields.forEach((field) => {
      if (!form[field].trim()) nextErrors[field] = true;
    });

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = true;
    if (form.phone && !/^[0-9+\-\s]{8,16}$/.test(form.phone)) nextErrors.phone = true;

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      toast.error('Please complete the highlighted fields.');
      return;
    }

    toast.success('Enquiry ready. Opening WhatsApp...');
    window.open(createWhatsAppUrl(form), '_blank', 'noopener,noreferrer');
    setForm(initialForm);
  };

  return (
    <section id="contact" className="section-band contact-section">
      <div className="section-shell contact-grid">
        <div className="glass-panel contact-info">
          <p className="eyebrow">Admissions open</p>
          <h2 className="section-title">Start with one message. We will guide the next step.</h2>
          <div className="contact-list">
            <a href="tel:09300840552">📞 093008 40552</a>
            <a href="https://wa.me/917000472701" target="_blank" rel="noreferrer">
              📱 WhatsApp: +91 7000472701
            </a>
            <span>🏫 Satyam Academy</span>
          </div>
          <div className="contact-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>

        <form className="glass-panel enquiry-form" onSubmit={submit} noValidate>
          <FloatingInput label="Full Name" name="name" value={form.name} error={errors.name} onChange={update} required />
          <FloatingInput label="Age" name="age" value={form.age} error={errors.age} onChange={update} required />
          <FloatingInput label="Email Address" name="email" value={form.email} error={errors.email} onChange={update} required />
          <FloatingInput label="Phone Number" name="phone" value={form.phone} error={errors.phone} onChange={update} required />
          <FloatingInput label="City / Address" name="address" value={form.address} error={errors.address} onChange={update} required />

          <label className={`field select-field ${errors.course ? 'field-error' : ''}`}>
            <select name="course" value={form.course} onChange={update} required>
              <option value="">Select course</option>
              {allCourses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            <span>Course Interested In</span>
          </label>

          <label className={`field select-field ${errors.batch ? 'field-error' : ''}`}>
            <select name="batch" value={form.batch} onChange={update} required>
              <option value="">Select batch</option>
              <option>Morning</option>
              <option>Evening</option>
              <option>Weekend</option>
            </select>
            <span>Preferred Batch</span>
          </label>

          <label className="field textarea-field">
            <textarea name="message" value={form.message} onChange={update} rows="4" placeholder=" " />
            <span>Message</span>
          </label>

          <button className="magnetic-btn btn btn-primary submit-btn" type="submit">
            Send Enquiry 🚀
          </button>
        </form>
      </div>
    </section>
  );
}

function FloatingInput({ label, error, ...props }) {
  return (
    <label className={`field ${error ? 'field-error' : ''}`}>
      <input placeholder=" " {...props} />
      <span>{label}</span>
    </label>
  );
}
