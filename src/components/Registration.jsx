import { useState } from 'react';

function Registration() {
  const [form, setForm] = useState({ name: '', email: '', company: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) {
      errs.name = 'Full name is required.';
    }
    if (!form.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.company.trim()) {
      errs.company = 'Company or affiliation is required.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className="section registration" id="registration">
      <div className="inner">
        <div className="section-header section-header--centered">
          <span className="section-tag">Join Us</span>
          <h2 className="section-title">RSVP for the Chowki</h2>
          <p className="section-desc">
            Let us know you'll be joining us on April 12th at Durga Mandir.
          </p>
        </div>
        <div className="registration__card">
          {submitted ? (
            <div className="success-message">
              <span className="success-message__icon">🙏</span>
              <div className="success-message__title">Thank you — see you there!</div>
              <div className="success-message__text">
                We look forward to welcoming you on April 12th at Durga Mandir.
                Jai Mata Di.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form__group">
                <label className="form__label" htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={`form__input${errors.name ? ' form__input--error' : ''}`}
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="form__error">{errors.name}</div>}
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form__input${errors.email ? ' form__input--error' : ''}`}
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="form__error">{errors.email}</div>}
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="company">Relation to Family</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className={`form__input${errors.company ? ' form__input--error' : ''}`}
                  placeholder="e.g. Family friend, Colleague, Neighbour"
                  value={form.company}
                  onChange={handleChange}
                />
                {errors.company && <div className="form__error">{errors.company}</div>}
              </div>
              <button type="submit" className="btn btn-primary form__submit">
                Confirm My Attendance
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Registration;
