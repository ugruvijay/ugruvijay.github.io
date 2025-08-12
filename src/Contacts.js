import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You can integrate with services like EmailJS, Netlify Forms, or your own backend
    alert('Thank you for your message! I will get back to you soon.');

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <div className="section__header">
          <h2 className="section__title">Get In Touch</h2>
          <p className="section__description">
            I'm always interested in hearing about new opportunities and projects
          </p>
        </div>

        <div className="contact__content">
          <div className="contact__info">
            <h3>Let's Connect</h3>
            <p>
              I'm currently looking for new opportunities and would love to hear from you. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>

            <div className="contact__details">
              <div className="contact__item">
                <div className="contact__icon">📧</div>
                <div className="contact__text">
                  <h4>Email</h4>
                  <a href="mailto:vijayugru@gmail.com">vijayugru@gmail.com</a>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">📱</div>
                <div className="contact__text">
                  <h4>Phone</h4>
                  <a href="tel:+12132556193">+1 (213) 255-6193</a>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">📍</div>
                <div className="contact__text">
                  <h4>Location</h4>
                  <span>San Diego, CA</span>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">💼</div>
                <div className="contact__text">
                  <h4>LinkedIn</h4>
                  <a href="https://linkedin.com/in/vijay-ugru" target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/vijay-ugru
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__form-container">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form__group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form__group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn--primary btn--full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;