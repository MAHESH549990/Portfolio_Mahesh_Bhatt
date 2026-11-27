import { useState } from 'react';

const items = [
  {
    n: '01', category: 'E-commerce', type: 'FULL STACK · E-COMMERCE', title: 'PurelyProducts', mark: 'PP', icon: 'fa-bag-shopping',
    desc: 'A full-stack shopping platform with accounts, product management, cart and orders, reviews, role-based access, Cloudinary images and order status tracking.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'Bootstrap', 'Cloudinary'],
    live: 'https://purelyproducts.onrender.com', repo: 'https://github.com/MAHESH549990/PurelyProducts',
  },
  {
    n: '02', category: 'Analytics', type: 'LINK MANAGEMENT · ANALYTICS', title: 'LinkPulse', mark: 'LP', icon: 'fa-link',
    desc: 'A link management platform for creating short URLs, organizing campaigns and reviewing click activity, with dedicated user and admin workspaces.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'Bootstrap'],
    live: 'https://linkpulse-es6s.onrender.com', repo: 'https://github.com/MAHESH549990/BYTEFORGE-LinkPulse',
  },
  {
    n: '03', category: 'Travel', type: 'TRAVEL · PROPERTY DISCOVERY', title: 'Wanderlust', mark: 'WL', icon: 'fa-compass',
    desc: 'A travel accommodation platform where guests discover, search and filter stays, explore property locations on an interactive map and leave reviews. Hosts can publish, edit and manage listings with photo uploads.',
    tech: ['React', 'Express API', 'MongoDB', 'Mapbox', 'Cloudinary', 'Passport', 'Joi'],
    live: 'https://wanderlust-llru.onrender.com', repo: 'https://github.com/MAHESH549990/wanderlust',
  },
  {
    n: '04', category: 'Streaming', type: 'VIDEO · ADAPTIVE STREAMING', title: 'StreamSmart', mark: 'SS', icon: 'fa-circle-play',
    desc: 'A streaming lab that compares fixed-quality playback with a custom adaptive bitrate algorithm. Simulate bandwidth, latency and packet loss, inspect playback telemetry, and explore HLS delivery with edge caching.',
    tech: ['React', 'Express', 'MongoDB', 'HLS.js', 'FFmpeg', 'JWT', 'Multer'],
    live: 'https://byteforge-streamsmart-1.onrender.com', repo: 'https://github.com/MAHESH549990/BYTEFORGE_StreamSmart',
  },
  {
    n: '05', category: 'Weather', type: 'WEATHER · CITY SEARCH', title: 'Weather Details', mark: 'WX', icon: 'fa-cloud-sun',
    desc: 'A responsive weather dashboard for searching a city and checking current conditions, temperature, high and low, weather description and feels-like temperature.',
    tech: ['React', 'Vite', 'Material UI', 'OpenWeatherMap API', 'JavaScript'],
    live: 'https://weather-details-m8jx.onrender.com', repo: 'https://github.com/MAHESH549990/Weather_Details',
  },
];
const filters = ['All projects', ...new Set(items.map((item) => item.category))];

export default function Projects() {
  const [filter, setFilter] = useState('All projects');
  const visibleProjects = items.filter((item) => filter === 'All projects' || item.category === filter);

  return (
    <section className="page-wrap content-page projects-page">
      <div className="eyebrow">04 / SELECTED WORK</div>
      <div className="page-heading"><h1>Projects<span>.</span></h1><p>Five live builds, each solving a different problem—from finding a stay to understanding a click.</p></div>
      <div className="project-controls">
        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {filters.map((item) => <button type="button" role="tab" aria-selected={filter === item} className={filter === item ? 'project-filter active' : 'project-filter'} key={item} onClick={() => setFilter(item)}>{item}<span>{item === 'All projects' ? String(items.length).padStart(2, '0') : String(items.filter((project) => project.category === item).length).padStart(2, '0')}</span></button>)}
        </div>
        <span className="project-result-count">SHOWING {String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
      </div>
      <div className="project-list" aria-live="polite">
        {visibleProjects.map((project) => <article className="work-card" key={project.n}>
          <div className="work-visual">
            <div className="work-visual-grid" />
            <div className="work-visual-top"><span>{project.type}</span><span>{project.n} / {String(items.length).padStart(2, '0')}</span></div>
            <div className="work-emblem"><i className={`fa-solid ${project.icon}`} aria-hidden="true" /><strong>{project.mark}</strong></div>
            <span className="work-visual-bottom">MAHESH BHATT · WEB APPLICATION</span>
          </div>
          <div className="work-info">
            <span className="project-kicker"><i className="fa-solid fa-square" aria-hidden="true" /> {project.type}</span>
            <h2>{project.title}</h2>
            <p>{project.desc}</p>
            <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer"><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> Live project</a><a href={project.repo} target="_blank" rel="noreferrer"><i className="fa-brands fa-github" aria-hidden="true" /> View source</a></div>
          </div>
        </article>)}
      </div>
      <div className="project-summary"><span><i className="fa-solid fa-code" aria-hidden="true" /> FULL STACK DEVELOPMENT</span><span><i className="fa-solid fa-database" aria-hidden="true" /> DATABASE DESIGN</span><span><i className="fa-solid fa-chart-line" aria-hidden="true" /> PRODUCT ANALYTICS</span></div>
    </section>
  );
}
