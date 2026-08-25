import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    'Mobile Number': '',
    'Email Subject': '',
    Message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('access_key', 'd1e9cca3-d10c-4e8a-97fc-d27874f8b169');
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: data,
    });

    if (res.ok) {
      setSubmitted(true);
      setFormData({ Name: '', Email: '', 'Mobile Number': '', 'Email Subject': '', Message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <section className="contact" id="contact">
      <h2 className="heading">
        Contact <span>Me!</span>
      </h2>

      <div className="contact-container">
        {/* Contact Details */}
        <div className="contact-details">
          <div className="contact-box">
            <i className="bx bx-phone" />
            <div>
              <h3>Call Me</h3>
              <p>+94 70 4655250</p>
            </div>
          </div>

          <div className="contact-box">
            <i className="bx bx-envelope" />
            <div>
              <h3>Email Me</h3>
              <p>
                <a href="mailto:sajiweerasinghe109@gmail.com">sajiweerasinghe109@gmail.com</a>
              </p>
            </div>
          </div>


        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit}>
          <div className="inpit-box">
            <input
              type="text"
              name="Name"
              placeholder="Full Name"
              value={formData.Name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="Email"
              placeholder="Email Address"
              value={formData.Email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="inpit-box">
            <input
              type="number"
              name="Mobile Number"
              placeholder="Mobile Number"
              value={formData['Mobile Number']}
              onChange={handleChange}
            />
            <input
              type="text"
              name="Email Subject"
              placeholder="Email Subject"
              value={formData['Email Subject']}
              onChange={handleChange}
            />
          </div>
          <textarea
            name="Message"
            cols="30"
            rows="10"
            placeholder="Your Message"
            value={formData.Message}
            onChange={handleChange}
            required
          />
          <input
            type="submit"
            value={submitted ? ' Message Sent!' : 'Send Message'}
            className="btn"
            style={{ cursor: 'pointer' }}
          />
        </form>
      </div>
    </section>
  );
};

export default Contact;
