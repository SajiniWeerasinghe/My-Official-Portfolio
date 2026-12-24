import { useState, useRef } from 'react';
import heroImg from '../assets/hero.jpg';

// Certificates data
import c1 from '../assets/c1.png';
import c2 from '../assets/c2.png';
import c3 from '../assets/c3.png';
import c4 from '../assets/c4.png';
import c5 from '../assets/c5.png';
import c6 from '../assets/c6.png';
import c7 from '../assets/c7.png';
import c8 from '../assets/c8.png';
import c9 from '../assets/c9.png';

// Volunteering data
import v1 from '../assets/v1.png';
import v2 from '../assets/v2.jpg';
import v3 from '../assets/v3.png';
import v4 from '../assets/v4.png';
import v5 from '../assets/v5.png';
import v6 from '../assets/v6.jfif';
import v7 from '../assets/v7.png';
import v8 from '../assets/v8.png';

const tabs = [
  { label: 'Education', icon: 'bx bxs-graduation' },
  { label: 'Working Experiences', icon: 'bx bxs-briefcase' },
  { label: 'Skills', icon: 'bx bxs-bolt' },
  { label: 'Awards & Certifications', icon: 'bx bxs-trophy' },
  { label: 'Volunteering Gallery', icon: 'bx bxs-heart' },
];

const skills = [
  { icon: 'bx bxl-html5', label: 'HTML' },
  { icon: 'bx bxl-css3', label: 'CSS' },
  { icon: 'bx bxl-javascript', label: 'JavaScript' },
  { icon: 'bx bxl-angular', label: 'Angular' },
  { icon: 'bx bxl-react', label: 'React.js' },
  { icon: 'bx bx-data', label: 'MySQL' },
  { icon: 'bx bxl-java', label: 'Java' },
  { icon: 'bx bxl-mongodb', label: 'MongoDB' },
  { icon: 'bx bxl-git', label: 'Git' },
  { icon: 'bx bxl-figma', label: 'Figma' },
];

const awards = [
  { img: c1, title: 'INSL-2024 Sabaragamuwa Province', desc: 'Winners', link: c1 },
  { img: c2, title: 'INSL-2023 Sabaragamuwa Province', desc: 'Top 10', link: c2 },
  { img: c3, title: 'Short Video Competition 2025', subtitle: 'By the Central Bank of Sri Lanka', desc: 'Special Recognition', link: c3 },
  { img: c4, title: 'IEEE Vesak Verse 24 AI Digital Art Competition', desc: 'Certificate of Participation', link: c4 },
  { img: c5, title: 'Code Quest V1.0 IEEE Student Branch', desc: 'Sabaragamuwa University - Finalist', link: c5 },
];

const certifications = [
  { img: c6, title: 'Python for Beginners', desc: 'Completed an online learning program conducted by the University of Moratuwa.', link: c6 },
  { img: c7, title: 'SQL (Basic) by HackerRank', desc: 'Successfully passed the HackerRank SQL (Basic) skill certification test.', link: c7 },
  { img: c8, title: 'Get Started with Figma', desc: 'Successfully completed an online project authorized by Coursera Project Network.', link: c8 },
  { img: c9, title: 'ReactJS for Beginners', desc: 'Successfully completed the online course offered by Simplilearn SkillUp.', link: c9 },
];

const volunteering = [
  {
    img: v1,
    title: 'Logistic Team Member',
    desc: 'IEEE Day 2023 - IEEE Student Branch of SUSL',
    link: 'https://www.linkedin.com/posts/ieee-student-branch-of-susl_ieee-susl-ieeeday2023-activity-7125052199293911040-xO6u?utm_source=share&utm_medium=member_desktop',
  },
  {
    img: v2,
    title: 'Volunteer',
    desc: 'Computing Undergraduate Research Symposium 2024 (ComURS 2024) Sabaragamuwa University of Sri Lanka',
    link: 'https://www.linkedin.com/posts/sajiniweerasinghe_comurs2024-researchsymposium-volunteerexperience-activity-7230626979962613760-kvf-?utm_source=share&utm_medium=member_desktop',
  },
  {
    img: v3,
    title: 'Program Team Member',
    desc: 'AURELIA v1.0 IEEE WIE Student Branch Affinity Group of SUSL',
    link: 'https://www.linkedin.com/posts/sajiniweerasinghe_aurelia-wie-ieee-activity-7230632058870513665-H9a2?utm_source=share&utm_medium=member_desktop',
  },
  {
    img: v4,
    title: 'Volunteer',
    desc: 'IEEE INSL Sabaragamuwa Provincial Competition 2024',
    link: 'https://www.linkedin.com/posts/sajiniweerasinghe_innovation-ieeesusl-sabaragamuwaprovince-activity-7284407384549048320-7qmN?utm_source=share&utm_medium=member_desktop',
  },
  {
    img: v5,
    title: 'Secretary Team Member',
    desc: 'CareerForge Phase 2 IEEE Student Branch of SUSL',
    link: 'https://www.linkedin.com/posts/sajiniweerasinghe_ieee-susl-ieeesusl-activity-7304399471537229824-y1nL?utm_source=share&utm_medium=member_desktop',
  },
  {
    img: v6,
    title: 'Delegates Team Leader',
    desc: 'PearlHack 3.0 IEEE WIE Student Branch Affinity Group of SUSL',
    link: v6,
  },
  {
    img: v7,
    title: 'Active Volunteer',
    desc: 'INSL Provincial Competition - Sabaragamuwa Province IEEE Student Branch of Sabaragamuwa University of Sri Lanka',
    link: v7,
  },
  {
    img: v8,
    title: 'Secretary Team Member',
    desc: 'CareerForge Phase 2 IEEE Student Branch of Sabaragamuwa University of Sri Lanka',
    link: v8,
  },
];

const Resume = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [awardSubTab, setAwardSubTab] = useState(0); // 0: Awards, 1: Certifications
  const contentRef = useRef(null);

  const handleTabClick = (idx) => {
    setActiveTab(idx);

    // Reset inner scroll containers to top and scroll content title into view
    setTimeout(() => {
      if (contentRef.current) {
        const scrollContainers = contentRef.current.querySelectorAll(
          '.edu-timeline, .skills-grid, .gallery-grid'
        );
        scrollContainers.forEach((container) => {
          container.scrollTop = 0;
        });

        const activeHeading = contentRef.current.querySelector('.resume-panel.active .panel-heading');
        if (activeHeading) {
          activeHeading.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }, 0);
  };

  return (
    <section className="resume active" id="resume">
      <div className="resume-container">
        {/* Left Sidebar with Profile and Vertical Tabs */}
        <div className="resume-sidebar">
          <div className="resume-profile resume-profile-no-image">
            <div className="resume-profile-info">
              <h2 className="resume-title">
                Why Hire <span>Me?</span>
              </h2>
            </div>
          </div>

          {/* Vertical Tabs */}
          <div className="resume-tabs-wrapper">
            <div className="resume-tabs">
              {tabs.map((tab, idx) => (
                <button
                  key={idx}
                  id={`resume-tab-${idx}`}
                  className={`resume-tab-btn${activeTab === idx ? ' active' : ''}`}
                  onClick={() => handleTabClick(idx)}
                >
                  <i className={tab.icon} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Tab Content */}
        <div className="resume-content" ref={contentRef}>
          {/* Education */}
          <div className={`resume-panel${activeTab === 0 ? ' active' : ''}`}>
            <h2 className="panel-heading">
              My <span>Education</span>
            </h2>
            <div className="edu-timeline">
              <div className="edu-card">
                <div className="edu-card-icon">
                  <i className="bx bxs-graduation" />
                </div>
                <div className="edu-card-body">
                  <span className="edu-year">2022 – 2026</span>
                  <h3>BSc (Hons) in Software Engineering</h3>
                  <p className="edu-place">Sabaragamuwa University of Sri Lanka</p>
                  <p className="edu-desc">Studies at Faculty of Computing</p>
                </div>
              </div>
              <div className="edu-card">
                <div className="edu-card-icon">
                  <i className="bx bxs-school" />
                </div>
                <div className="edu-card-body">
                  <span className="edu-year">2011 – 2020</span>
                  <h3>G.C.E. Advanced Level Examination</h3>
                  <p className="edu-place">R/Gankanda Central College, Pelmadulla</p>
                  <p className="edu-desc">Physical Science Stream <br></br></p><p> Combined Mathematics – B | Chemistry - B | Physics – B
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Working Experiences */}
          <div className={`resume-panel${activeTab === 1 ? ' active' : ''}`}>
            <h2 className="panel-heading">
              My <span>Experiences</span>
            </h2>
            <div className="edu-timeline">
              <div className="edu-card">
                <div className="edu-card-icon">
                  <i className="bx bxs-briefcase" />
                </div>
                <div className="edu-card-body">
                  <span className="edu-year">Aug 2025 – Feb 2026</span>
                  <h3>Software Engineering Intern</h3>
                  <p className="edu-place">Atlato Pty Ltd, Australia</p>
                  <p ><br></br>
                    • Developed and maintained frontend application features using Angular and
                    TypeScript.

                    <br></br>
                    • Integrated REST APIs and implemented dashboards, CRUD operations, and role
                    based functionality.


                    <br></br>
                    • Participated in testing, debugging, code reviews, and technical documentation.

                    <br></br>
                    • Collaborated with team members using Jira, Confluence, Bitbucket, and Microsoft
                    Teams.

                    <br></br>
                    • Gained practical experience applying software engineering concepts in a
                    professional environment.

                    <br></br>
                    • Strengthened communication, teamwork, problem-solving, and technical
                    explanation skills.</p>
                </div>
              </div>
              <div className="edu-card">
                <div className="edu-card-icon">
                  <i className="bx bxs-briefcase" />
                </div>
                <div className="edu-card-body">
                  <span className="edu-year">Aug 2026 – Nov 2026</span>
                  <h3>Freelance AI Associate</h3>
                  <p className="edu-place">Innodata Inc.</p>
                  <p>
                    • Performed AI data annotation and labeling tasks to support AI model training and
                    development.
                    <br></br>
                    • Reviewed and labeled datasets according to project-specific guidelines and
                    instructions.

                    <br></br>
                    • Maintained accuracy and consistency while handling structured data annotation
                    tasks.

                    <br></br>
                    • Contributed to AI data quality through careful evaluation and adherence to quality
                    standards. Adapted to different project requirements and annotation workflows</p>
                </div>
              </div>
            </div>

          </div>

          {/* Skills */}
          <div className={`resume-panel${activeTab === 2 ? ' active' : ''}`}>
            <h2 className="panel-heading">
              My <span>Skills</span>
            </h2>
            <div className="skills-grid">
              {skills.map((skill, idx) => (
                <div className="skill-card" key={idx}>
                  <i className={skill.icon} />
                  <span>{skill.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Awards & Certifications */}
          <div className={`resume-panel${activeTab === 3 ? ' active' : ''}`}>
            <h2 className="panel-heading">
              My <span>Awards &amp; Certifications</span>
            </h2>

            {/* Horizontal Sub-Tabs */}
            <div className="sub-tabs-wrapper">
              <button
                className={`sub-tab-btn${awardSubTab === 0 ? ' active' : ''}`}
                onClick={() => setAwardSubTab(0)}
              >

                <span>Awards</span>
              </button>
              <button
                className={`sub-tab-btn${awardSubTab === 1 ? ' active' : ''}`}
                onClick={() => setAwardSubTab(1)}
              >
                <span>Certifications</span>
              </button>
            </div>

            <div className="gallery-grid">
              {(awardSubTab === 0 ? awards : certifications).map((item, idx) => (
                <div className="gallery-card" key={idx}>
                  <img src={item.img} alt={item.title} />
                  <div className="gallery-overlay">
                    <h4>{item.title}</h4>
                    {item.subtitle && <h5>{item.subtitle}</h5>}
                    <p>{item.desc}</p>
                    <a href={item.link} target="_self" className="gallery-link">
                      <i className="bx bx-link-external" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering Gallery */}
          <div className={`resume-panel${activeTab === 4 ? ' active' : ''}`}>
            <h2 className="panel-heading">
              My <span>Volunteering Gallery</span>
            </h2>
            <div className="gallery-grid">
              {volunteering.map((item, idx) => (
                <div className="gallery-card" key={idx}>
                  <img src={item.img} alt={item.title} />
                  <div className="gallery-overlay">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="gallery-link">
                      <i className="bx bx-link-external" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
