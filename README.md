# Hello React

A minimal React application built with Vite, showcasing component-based UI development.

## 🚀 Features

- **React 19** with modern hooks
- **Vite** for fast development and optimized builds
- **Component Architecture** with reusable Header, Footer, and HelloMessage components
- **ESLint** for code quality

## 📁 Project Structure

```
hello-react/
├── components/          # Reusable React components
│   ├── Header.jsx       # App header with title
│   ├── Footer.jsx       # App footer with dynamic year
│   └── HelloMessage.jsx # Main content component
├── src/
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   ├── App.css          # App styles
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML entry point
└── vite.config.js       # Vite configuration
```

## 🛠️ Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run linter

```bash
npm run lint
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## 🏗️ Tech Stack

- **React** 19.2.0
- **Vite** 7.3.1
- **ESLint** 9.39.1