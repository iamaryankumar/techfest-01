# TECHFEST 2027: Enter the Core

A 3D interactive festival website built with Three.js.

## Features
- 11,000-particle system (5,000 on phones) that morphs on scroll: wordmark, sphere, field, double helix, torus knot, portal
- Cursor repulsion, click shockwaves, drag to rotate
- Six clickable 3D event crystals linked to event cards and the registration form
- Switchable forms (knot, cube, galaxy), tilting event card, animated schedule tabs, countdown
- Responsive, reduced-motion support, readable fallback without WebGL

## Run
Open `index.html` in a browser. It is self-contained and works offline.

## Edit and rebuild
    npm install
    npm run build

Source is in `src/`. Content (events, schedule) is at the top of `src/main.js`.

## Note
Concept project: events, dates and prizes are sample content. The registration form is a front-end demo and sends or stores nothing.

## Credits
[Three.js](https://threejs.org) (MIT licence). Built with AI assistance.
