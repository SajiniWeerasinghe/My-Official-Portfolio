import { useState } from 'react';
import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';
import p5 from '../assets/p5.png';
import p6 from '../assets/p6.png';
import p7 from '../assets/p7.png';
import p8 from '../assets/p8.png';
import p9 from '../assets/p9.png';
import p10 from '../assets/p10.png';
import p11 from '../assets/p11.png';
import p12 from '../assets/p12.png';
import p13 from '../assets/p13.png';
import p14 from '../assets/p14.png';

const categories = ['Web Development', 'UI/UX', 'Automation', 'AI & ML'];

const projects = [
  {
    category: 'Web Development',
    img: p1,
    alt: 'beast-buddy',
    github: 'https://github.com/HiruniWijerathna/Web-Mini-Project',
  },
  {
    category: 'Web Development',
    img: p7,
    alt: 'issue-tracker',
    github: 'https://github.com/SajiniWeerasinghe/Issue-Tracker',
  },
  {
    category: 'Web Development',
    img: p2,
    alt: 'sweetella',
    github: 'https://github.com/SajiniWeerasinghe/sweetella-cake-shop-webapp-react',
  },
  {
    category: 'Web Development',
    img: p5,
    alt: 'capstone-project',
    github: 'https://github.com/ZNilakshi/Capstone-Project',
  },
  {
    category: 'Web Development',
    img: p8,
    alt: 'miniblog-crud',
    github: 'https://github.com/SajiniWeerasinghe/Miniblog-Crud-App',
  },
  {
    category: 'Web Development',
    img: p9,
    alt: 'real-estate',
    github: 'https://github.com/SajiniWeerasinghe/Real-Estate-Website',
  },
  {
    category: 'Web Development',
    img: p6,
    alt: 'quiz-hub',
    github: 'https://github.com/SajiniWeerasinghe/QuizHub',
  },
  {
    category: 'Automation',
    img: p10,
    alt: 'n8n-spreadsheet-automation',
    github: 'https://github.com/SajiniWeerasinghe/AI-Spreadsheet-Assistant',
  },
  {
    category: 'Automation',
    img: p11,
    alt: 'n8n-new-user-signup-automation',
    github: 'https://github.com/SajiniWeerasinghe/User-Signup-Followup-Automation',
  },
  {
    category: 'UI/UX',
    img: p12,
    alt: 'issue-tracker-ui',
    github: 'https://www.figma.com/design/GLn8C7teywzhZejmqSa4Xi/Issue-Tracker?node-id=0-1&t=ZqZn0GsjkvoyQLQQ-1',
  },
  {
    category: 'UI/UX',
    img: p13,
    alt: 'sweetella-ui',
    github: 'https://www.figma.com/design/Ie5q4CissuwfnX3laCwwNj/Sweetella?node-id=0-1&t=Ny71RrZjxDhTmhwC-1',
  },
  {
    category: 'UI/UX',
    img: p14,
    alt: 'nihongo-ui',
    github: 'https://www.figma.com/design/pgia6zG9eCYLRk0BYT34S8/NihonGo---Japanese-Language-Learning-App?node-id=0-1&t=UyRzsGWVDeq1wJty-1',
  },

];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('Web Development');

  const filteredProjects = projects.filter((project) => project.category === activeCategory);

  return (
    <section className="portfolio" id="portfolio">
      <h2 className="heading">
        Latest <span>Project</span>
      </h2>

      <div className="portfolio-tabs">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`portfolio-tab ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="portfolio-container">
        {filteredProjects.map((project, idx) => {
          const iconClass = project.category === 'UI/UX' ? 'bx bxl-figma' : 'bx bxl-github';

          return (
            <div className="portfolio-box" key={`${project.category}-${idx}`}>
              {project.img && <img src={project.img} alt={project.alt} />}
              <div className="porfolio-layer">
                <div className="social-media-0">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <i className={iconClass} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
