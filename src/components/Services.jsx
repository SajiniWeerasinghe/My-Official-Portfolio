const services = [
  {
    icon: 'bx bx-code-alt',
    title: 'Full-Stack Development',
    desc: 'Developing end-to-end web solutions, seamlessly building both responsive frontends and robust backend systems.',
    tag: 'Full-Stack',
  },
  {
    icon: 'bx bx-globe',
    title: 'Web Development',
    desc: 'Designing and building scalable, fast, modern, and mobile-friendly websites with clean architecture.',
    tag: 'Web',
  },
  {
    icon: 'bx bx-desktop',
    title: 'AI Data Annotation & Evaluation',
    desc: 'Performing AI data annotation, labeling, evaluation, and quality-focused tasks to support ML model improvement.',
    tag: 'AI & Data',
  },
  {
    icon: 'bx bx-code',
    title: 'Graphic Design & UI/UX',
    desc: 'Designing engaging graphics, social media creatives, and user-friendly digital interfaces.',
    tag: ' Design',
  },
  {
    icon: 'bx bx-pencil',
    title: 'Technical Writing',
    desc: 'Authoring clear, comprehensive technical documentation, API specs, developer guides, and tutorials.',
    tag: 'Docs',
  },
  {
    icon: 'bx bx-heart',
    title: 'Volunteer Work',
    desc: 'Organizing events, mentoring, and dedicating time to IEEE & university technical community projects.',
    tag: 'Community',
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <h2 className="heading">
          What I&apos;m <span>Doing</span>
        </h2>

      </div>

      <div className="services-container">
        {services.map((service, idx) => (
          <div className="services-box" key={idx}>
            <div className="services-box-header">
              <div className="services-icon-wrapper">
                <i className={service.icon} />
              </div>
              <span className="services-tag">{service.tag}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
