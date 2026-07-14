import React from 'react';
import './styles.css';

const About = () => (
  <div className="about">
    <h2>About This Project</h2>
    <p className="subtitle">This micro-frontend is loaded from the About remote app.</p>

    <section className="section">
      <h3>Micro-Frontend Architecture</h3>
      <p>
        This demo uses Webpack 5 Module Federation to compose a single application from
        independent, deployable micro-frontends. Each remote owns its own build, dependencies,
        and release cycle.
      </p>
    </section>

    <section className="section">
      <h3>Included Remotes</h3>
      <ul>
        <li><strong>Host</strong> — Shell app with routing and shared layout.</li>
        <li><strong>Nav</strong> — Shared navigation component.</li>
        <li><strong>Dashboard</strong> — Data visualization micro-frontend.</li>
        <li><strong>About</strong> — Information page micro-frontend.</li>
      </ul>
    </section>

    <section className="section">
      <h3>Tech Stack</h3>
      <ul>
        <li>React 18</li>
        <li>Webpack 5 + Module Federation</li>
        <li>Babel</li>
        <li>React Router</li>
        <li>Recharts</li>
      </ul>
    </section>
  </div>
);

export default About;
