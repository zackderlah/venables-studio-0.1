# VENABLES — Digital Architecture

A React + Vite implementation of the VENABLES studio landing + lab experience.

## Stack

- [Vite](https://vitejs.dev/) `^5`
- [React](https://react.dev/) `^18`

## Structure

```
src/
  App.jsx               # View orchestration (landing → lab transition)
  main.jsx              # React entry
  components/
    LandingView.jsx     # Full-screen landing with DNA canvas
    LabView.jsx         # Studio portal with hero, capabilities, footer
    ServiceItem.jsx     # Reusable capability list item
  hooks/
    useDnaCanvas.js     # Animated DNA helix canvas hook
  styles/
    global.css          # Design tokens + layout
```

## Getting started

```bash
npm install
npm run dev
```
