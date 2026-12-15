# Simple React Practice App

A lightweight Vite + React playground built for practicing React components, hooks (`useState`, `useEffect`), and local state management.

## Features

- **Theme Toggle** ([`src/App.jsx`](src/App.jsx)): Switch between light and dark themes using CSS custom properties and `data-theme`.
- **Live Greeting** ([`src/App.jsx`](src/App.jsx)): Controlled input that updates the greeting banner in real time.
- **Interactive Counter** ([`src/components/CounterCard.jsx`](src/components/CounterCard.jsx)): Increment, decrement, reset, and choose between step sizes (`1`, `5`, `10`).
- **Practice Checklist** ([`src/components/TodoCard.jsx`](src/components/TodoCard.jsx)): Add, complete, filter (`All`, `Active`, `Done`), and delete tasks with `localStorage` persistence.

## Tech Stack

- React 19
- Vite 6

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview the production build:**

   ```bash
   npm run preview
   ```

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── components/
        ├── CounterCard.jsx
        └── TodoCard.jsx
```
