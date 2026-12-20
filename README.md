# SciLab 3D

**An interactive, browser-based open science laboratory for physics and chemistry.**

SciLab 3D is an early-stage open-source project. The first release focuses on an interactive 3D mechanics workspace, with a simple pendulum as the first fully interactive experiment and projectile motion as a second selectable mechanics model. Basic chemistry calculation utilities are included as an initial foundation; the chemistry scene is planned, not yet implemented.

## Features in v0.1.0

- Real-time 3D scene rendered with Three.js.
- Orbit camera: drag to rotate, scroll to zoom.
- Simple pendulum with adjustable string length, initial angle and gravity.
- Live theoretical period and frequency calculations.
- Projectile-motion scene with adjustable launch speed and angle.
- Ideal projectile range, flight-time and maximum-height calculations.
- Run, pause and reset controls.
- English and Persian UI toggle.
- Unit tests for core physics and chemistry calculations.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
git clone https://github.com/YOUR_USERNAME/scilab-3d.git
cd scilab-3d
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

## Publish to GitHub Pages

1. Create a GitHub repository named **scilab-3d**.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Set **Build and deployment → Source** to **GitHub Actions**.
5. The included workflow builds the app and deploys `dist/` automatically.
6. Your site will be available at `https://YOUR_USERNAME.github.io/scilab-3d/`.

If you choose a different repository name, update `base` in `vite.config.ts` to `/<repository-name>/`.

## Project structure

```text
src/
  chemistry/       Basic solution calculations
  components/      Three.js scene
  experiments/     Experiment catalog
  physics/         Physics models
  App.tsx          Application shell and controls
  styles.css       Responsive visual system
tests/             Unit tests
```

## Scientific scope and limitations

- The pendulum uses the small-angle approximation: `T = 2π√(L/g)`. The rendered angle follows the corresponding harmonic approximation.
- Projectile motion assumes constant gravity and no air resistance.
- Chemistry helpers are idealized educational calculations. They do not model activity coefficients, temperature dependence, weak-acid equilibria, or reaction kinetics.
- This is an educational simulator, not a substitute for laboratory safety procedures or measured experimental data.

## Roadmap

- [x] 3D mechanics workspace
- [x] Simple pendulum controls and theoretical measurements
- [x] Projectile-motion model and scene
- [x] Persian / English interface
- [x] Core calculation tests
- [ ] Free-fall experiment
- [ ] Chemistry bench with interactive glassware
- [ ] Acid-base titration and equilibrium models
- [ ] Experiment save / export and student lab reports
- [ ] Expanded accessibility and mobile touch controls

## License

MIT. See [LICENSE](LICENSE).
