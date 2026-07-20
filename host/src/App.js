import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles.css';

const Nav = React.lazy(() => import('nav/Nav'));
const Dashboard = React.lazy(() => import('dashboard/Dashboard'));
const About = React.lazy(() => import('about/About'));
const Calculator = React.lazy(() => import('calculator/Calculator'));

const Home = () => (
  <div className="page">
    <h1>Welcome to the MicroFrontend Host</h1>
    <p>This shell app loads remote micro-frontends at runtime.</p>
  </div>
);

const Fallback = () => <div className="loading">Loading micro-frontend...</div>;

const App = () => (
  <Router>
    <div className="app">
      <Suspense fallback={<Fallback />}>
        <Nav />
      </Suspense>
      <main className="main">
        <Suspense fallback={<Fallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/calculator" element={<Calculator />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  </Router>
);

export default App;
