# MicroFrontend

A micro-frontend architecture demo built with **React 18**, **Webpack 5 Module Federation**, and **React Router**.

## Architecture

- **Host** (`/host`) — Shell application that composes remotes and handles routing.
- **Nav** (`/nav`) — Shared navigation component exposed as a remote.
- **Dashboard** (`/dashboard`) — Data visualization micro-frontend with stat cards and a chart.
- **About** (`/about`) — Information page micro-frontend.

Each app is built independently and can be developed, deployed, and versioned on its own.

## Getting Started

```bash
npm install
npm start
```

This starts all four dev servers on separate ports:

| App       | Port |
|-----------|------|
| Host      | 3000 |
| Dashboard | 3001 |
| About     | 3002 |
| Nav       | 3003 |

Open [http://localhost:3000](http://localhost:3000) to view the composed application.

## Build

```bash
npm run build
```

This produces production bundles for each app under their respective `dist/` directories.

## Project Structure

```
MicroFrontend/
├── host/        # Shell app
├── nav/         # Shared navigation remote
├── dashboard/   # Dashboard remote
├── about/       # About page remote
├── package.json # Root dependencies and scripts
└── README.md
```

## How It Works

The host consumes remotes via Webpack Module Federation:

```js
new ModuleFederationPlugin({
  name: 'host',
  remotes: {
    nav: 'nav@http://localhost:3003/remoteEntry.js',
    dashboard: 'dashboard@http://localhost:3001/remoteEntry.js',
    about: 'about@http://localhost:3002/remoteEntry.js'
  },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } }
});
```

React is configured as a singleton so only one instance is loaded across all micro-frontends.
