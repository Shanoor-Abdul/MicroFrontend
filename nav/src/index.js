import React from 'react';
import { createRoot } from 'react-dom/client';
import Nav from './Nav';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<Nav />);
}
